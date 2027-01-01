/**
 * npm run grading:offline -- "<test folder>" [--approve[=class]] [--auto-approve --total=N] [--dry] [--fresh[=student]] [--no-wait] [--resplit]
 *   [--provider=anthropic|openai|deepseek] [--model=] [--effort=] [--price=IN,OUT[,CACHED]] [--max-tokens=] [--one-at-a-time]
 *
 * Grades a folder of scanned school-test answer sheets with an AI model,
 * unattended, and leaves a graded PDF in each student's folder plus a class
 * marks workbook. Claude by default; OpenAI and DeepSeek too (providers/). A
 * provider with a batch service gets one batch at half price; one without (or
 * --one-at-a-time) gets the sheets one by one. Runbook: scripts/grading/OFFLINE.md.
 *
 * Every run moves things on as far as they can go and stops:
 *   1. a class with no scheme: the model drafts one from the question paper, then
 *      the run STOPS for the owner to read scheme.md and run again with --approve
 *      (with --auto-approve --total=N, used for nda-tracker's written tests, a
 *      draft that passes its check and adds up to N is approved at once and the
 *      sheets are graded in the same run; any other draft still stops);
 *   2. an approved class: every sheet not yet graded is marked in one batch, each
 *      answer checked by the online lane's checker; a failure is retried once with
 *      the problems named, then left for a person ("check these");
 *   3. graded sheets get their red marks drawn and a report PDF; the workbook is
 *      rewritten.
 * State lives in grading-inbox/offline/<test>/state.json (gitignored), so a run
 * that is stopped, or started with --no-wait, picks up its batches next time.
 * Student names never go to the API: requests are numbered.
 *
 * --session (2026-12-30): no API at all. A Claude session writes each sheet's
 * answer.json (the shape the API answers in) after reading its pages; this
 * prepares the pages, then checks, draws and reports exactly as for an API
 * answer. Run it again after each edit: only changed answers are redone. With
 * --join it takes over the ungraded sheets of a test an API started, on the same
 * approved scheme; the sheets already graded stay as they are.
 *
 * --resplit (2026-12-28): sheets graded before two-page photos were split get
 * their pages split now and every mark moved onto the page it sat on; marks and
 * report are rebuilt from the answer they were graded with. No API call, no cost.
 *
 * --exam="<bank exam name>" --subject=<name> on any run (2027-01-02): every
 * approved scheme's questions get their chapters before the sheets are marked,
 * so every report has chapter-wise strength. Kept in state.json: give them once.
 *
 * --chapters (2026-12-28), for sheets already graded: give each
 * scheme question the chapter of the bank question it is (chapterStrength.ts, reading
 * the bank only) into the class's chapters.json, then rebuild every graded
 * sheet's report with a chapter-wise strength section. No API call, no cost.
 * scheme.json is left alone (editing it would undo its approval).
 */
import { config } from "dotenv";
config({ path: ".env.local", override: true });
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { basename, join, resolve } from "node:path";
import { chapterStrength, keepHandTags, matchChapters } from "../../../src/lib/answerSheets/chapterStrength";
import { INBOX, fail, runPages } from "../inbox";
import { dayLabel, drawReport } from "../report";
import {
  GRADE_SCHEMA,
  SCHEME_SCHEMA,
  cost,
  gradeJob,
  gradingRules,
  imageTokens,
  isBlankPage,
  priceFor,
  schemeJob,
  usd,
  type Job,
  type PageImage,
  type Price,
  type Result,
  type Usage,
} from "./api";
import { collectBatch, sendOneByOne } from "./dispatch";
import { discoverTest, reportFileName, slug, type ClassGroup, type Student, type Tree } from "./folder";
import { gradeSheet, type ModelGrade } from "./grading";
import { graderChange, providerFor, type Provider, type ProviderName, type Settings } from "./providers";
import { loadBankRows } from "./bank";
import { autoApproval, schemeMarkdown, schemeStateWithFile, validateScheme, type Scheme } from "./scheme";
import { classSheetRows, writeWorkbook, type StudentResult } from "./workbook";

type StudentState = {
  status: "pending" | "retry" | "graded" | "failed";
  attempts: number;
  errors?: string[];
  /** The last failure came from our checker on a real answer (answer.json), not an API error. */
  answered?: boolean;
  total?: number;
  checkThese?: string[];
  blankPages?: number[];
  /** --session: the answer.json these marks came from; a changed file is marked again. */
  answerHash?: string;
};
type ClassState = {
  scheme: "none" | "drafted" | "approved";
  schemeAttempts?: number;
  approvedHash?: string;
  students: Record<string, StudentState>;
};
type Meta = { cls: string; student?: string };
type Pending = { batchId: string; requests: Record<string, Meta> };
type State = {
  /** Missing in a state from before providers: Anthropic. */
  provider?: ProviderName;
  model: string;
  effort: string | null;
  maxTokens?: number;
  /** Dollars per million tokens the run bills at (--price, or Claude's table). */
  price?: Price | null;
  spent: number;
  pending: Pending[];
  classes: Record<string, ClassState>;
  /** The bank's exam and subject (--exam, --subject), for each question's chapter. Kept, so later runs need no flags. */
  bank?: { exam: string; subject: string };
};

type ChaptersFile = { exam: string; subject: string; sitting: string | null; chapters: Record<string, string | null>; unmatched: string[] };

const MAX_ATTEMPTS = 2;
/** Rough output per sheet (thinking + the grade) for --dry. Measured figures replace it after a real run. */
const DRY_OUTPUT_TOKENS = { scheme: 12_000, sheet: 8_000 };
/** For --dry before a scheme exists: a 20-question scheme with model answers runs about this long. */
const DRY_SCHEME_TOKENS = 5_000;

const args = process.argv.slice(2);
const flag = (name: string) => args.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
const flagValue = (name: string) => flag(name)?.split("=").slice(1).join("=") || null;
const log = (line: string) => console.log(line);

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

function readTree(dir: string): Tree {
  const entries = readdirSync(dir, { withFileTypes: true });
  return {
    name: basename(dir),
    files: entries.filter((e) => e.isFile()).map((e) => e.name),
    dirs: entries.filter((e) => e.isDirectory()).map((e) => readTree(join(dir, e.name))),
  };
}

function main() {
  const folder = args.find((a) => !a.startsWith("--"));
  if (!folder) fail('Usage: npm run grading:offline -- "<test folder>" [--approve[=class]] [--dry] [--fresh[=student]] [--no-wait] [--provider=] [--model=] [--price=]');
  const root = resolve(folder);
  if (!existsSync(root) || !statSync(root).isDirectory()) fail(`Not a folder: ${root}`);

  const { classes, warnings } = discoverTest(readTree(root));
  warnings.forEach((w) => log(`! ${w}`));
  if (classes.length === 0) fail("No class found: a class folder holds the question paper PDF and one folder per student.");

  const work = join(INBOX, "offline", slug(basename(root)));
  mkdirSync(work, { recursive: true });
  const statePath = join(work, "state.json");
  const saved: State | null = existsSync(statePath) ? JSON.parse(readFileSync(statePath, "utf8")) : null;
  const state: State = saved ?? { model: "", effort: null, spent: 0, pending: [], classes: {} };
  const provider = chooseGrader(state, saved !== null);
  const save = () => writeFileSync(statePath, JSON.stringify(state, null, 2) + "\n");

  const ctx = new Run(root, work, classes, state, save, provider);
  const exam = flagValue("exam");
  const subject = flagValue("subject");
  if (Boolean(exam) !== Boolean(subject)) fail('--exam="<bank exam name>" and --subject=<name> go together.');
  if (exam && subject) state.bank = { exam, subject };
  if (flag("chapters")) {
    if (!state.bank) fail('--chapters needs --exam="<bank exam name>" and --subject=<name>');
    return ctx.chapters();
  }
  if (flag("session")) return ctx.session();
  return flag("resplit") ? ctx.resplit() : ctx.go();
}

/**
 * Settle provider, model, effort, length and price from the flags and what the
 * test was graded with so far, refusing a switch that would mix two graders in
 * one test (graderChange). Writes them into state.
 */
function chooseGrader(state: State, existing: boolean): Provider {
  const was = { provider: state.provider ?? "anthropic", model: state.model };
  const provider = providerFor(flag("session") ? "session" : (flagValue("provider") ?? was.provider));
  const same = existing && provider.name === was.provider;
  const model = flagValue("model") ?? (same ? was.model : provider.defaultModel);
  if (!model) fail(`${provider.label} needs --model=<name>: model names change too often to keep a default here. Take it from ${provider.label}'s models page.`);
  if (existing) {
    const anyGraded = Object.values(state.classes).some((c) => Object.values(c.students).some((s) => s.status === "graded"));
    const why = graderChange(was, { provider: provider.name, model }, { anyGraded, pending: state.pending.length > 0, freshAll: flag("fresh") !== undefined && flagValue("fresh") === null, join: Boolean(flag("join")) });
    if (why) fail(why);
  }
  const keep = same && model === was.model;
  state.provider = provider.name;
  state.model = model;
  state.effort = flagValue("effort") ?? (same ? state.effort : provider.defaultEffort);
  if (state.effort && provider.name === "deepseek") {
    log("! DeepSeek takes no effort setting: --effort is ignored.");
    state.effort = null;
  }
  const maxTokens = Number(flagValue("max-tokens") ?? (same ? state.maxTokens : undefined) ?? provider.defaultMaxTokens);
  if (!Number.isInteger(maxTokens) || maxTokens < 1000) fail(`--max-tokens must be a whole number of at least 1000.`);
  state.maxTokens = maxTokens;
  state.price = priceFor(provider.name, model, flagValue("price")) ?? (keep ? (state.price ?? null) : null);
  return provider;
}

class Run {
  private rules = gradingRules(readFileSync(join("scripts", "grading", "GRADING.md"), "utf8"));
  private dry = Boolean(flag("dry"));
  private noWait = Boolean(flag("no-wait"));
  /** Students whose pages are prepared afresh (--fresh), once. */
  private refresh = new Set<string>();
  private told = new Set<string>();

  /** One request at a time (full price): a provider with no batch service, or --one-at-a-time. */
  private oneByOne: boolean;
  private settings: Settings;

  constructor(
    private root: string,
    private work: string,
    private classes: ClassGroup[],
    private state: State,
    private save: () => void,
    private provider: Provider,
  ) {
    this.oneByOne = provider.batchDiscount === null || Boolean(flag("one-at-a-time"));
    this.settings = { model: state.model, effort: state.effort, maxTokens: state.maxTokens ?? provider.defaultMaxTokens };
    for (const c of classes) {
      const cs = (state.classes[c.name] ??= { scheme: "none", students: {} });
      for (const s of c.students) cs.students[s.name] ??= { status: "pending", attempts: 0 };
    }
  }

  private classDir = (c: ClassGroup) => join(this.work, slug(c.name));
  private studentDir = (c: ClassGroup, s: Student) => join(this.classDir(c), "students", slug(s.name));
  private schemePath = (c: ClassGroup) => join(this.classDir(c), "scheme.json");
  private chaptersPath = (c: ClassGroup) => join(this.classDir(c), "chapters.json");
  private byName = (name: string) => this.classes.find((c) => c.name === name);

  private grader() {
    const s = this.state;
    return `${this.provider.label} ${s.model}${s.effort ? `, effort ${s.effort}` : ""}`;
  }

  /** --session: mark from the answer.json files a session wrote. Calls no API. */
  async session() {
    log(`Grader: ${this.provider.label}. Work folder: ${this.work}`);
    this.approve();
    await this.tagChapters();
    for (const c of this.classes) {
      const cs = this.state.classes[c.name];
      if (cs.scheme !== "approved") {
        log(existsSync(this.schemePath(c)) ? `${c.name}: scheme.json waits for --approve.` : `${c.name}: write the marking scheme to ${this.schemePath(c)}, then run again with --approve.`);
      }
      for (const s of c.students) {
        const st = cs.students[s.name];
        const dir = this.studentDir(c, s);
        const answerPath = join(dir, "answer.json");
        if (!existsSync(join(dir, "pages", "pages.json"))) {
          const pages = this.prepare(dir, join(this.root, ...s.path), s.scans, false);
          log(`  ${s.name}: ${pages.length} page(s) ready in ${join(dir, "grid")}`);
        }
        // Graded by an API before the session joined (--join): it stays as it is.
        if (st.status === "graded" && !st.answerHash) continue;
        if (!existsSync(answerPath)) {
          log(`  ${s.name}: to mark. Write ${answerPath}`);
          continue;
        }
        if (cs.scheme !== "approved") continue;
        const text = readFileSync(answerPath, "utf8");
        // The scheme counts too: marks checked against an older one are checked again.
        const hash = sha256(text + cs.approvedHash);
        if (st.status === "graded" && st.answerHash === hash) continue;
        const done = this.markSheet(c, s, st, JSON.parse(text) as ModelGrade);
        if (!done.ok) {
          Object.assign(st, { status: "pending", errors: done.errors, total: undefined });
          log(`! ${s.name}: fix answer.json:\n${done.errors.map((e) => `    - ${e}`).join("\n")}`);
          continue;
        }
        st.answerHash = hash;
        log(`  ${s.name}: ${done.total}/${done.max}. Look at every page in ${join(dir, "preview")}`);
      }
    }
    this.save();
    this.writeWorkbook();
  }

  async go() {
    const p = this.provider;
    if (p.name === "session") fail("This test is marked in a session: run it with --session (or --fresh with --provider= to grade it all again by API).");
    log(`Grader: ${this.grader()}, ${this.oneByOne ? "one sheet at a time (full price)" : `one batch (${Math.round((1 - p.batchDiscount!) * 100)}% off)`}. Work folder: ${this.work}`);
    if (!this.dry && !this.state.price) {
      fail(`No price for ${this.state.model}: pass --price=IN,OUT[,CACHED] in dollars per million tokens, from ${p.label}'s pricing page. The run keeps count of what it spends.`);
    }
    if (!this.dry && !process.env[p.keyEnv]) fail(`No ${p.keyEnv} in .env.local: add your ${p.label} API key there.`);
    if (!(await this.collectPending())) return;
    this.approve();
    this.applyFresh();

    // Rounds: the scheme drafts and the sheets, then retries, until nothing is left to send.
    for (let round = 0; round < MAX_ATTEMPTS + 1; round++) {
      if (!this.dry) await this.tagChapters();
      const requests = [...this.schemeRequests(), ...this.gradeRequests()];
      if (requests.length === 0 || this.dry) break;
      const meta = new Map(requests.map((r) => [r.job.id, r.meta]));
      const jobs = requests.map((r) => r.job);
      if (this.oneByOne) {
        log(`Sending ${jobs.length} request(s) to ${p.label}, one at a time (it is safe to stop and run again later)...`);
        await sendOneByOne(p, jobs, this.settings, (job, r) => {
          this.take(meta.get(job.id)!, r, false);
          this.save();
        });
        continue;
      }
      const batchId = await p.submit!(jobs, this.settings);
      this.state.pending.push({ batchId, requests: Object.fromEntries(meta) });
      this.save();
      log(`Sent batch ${batchId} to ${p.label}: ${jobs.length} request(s).`);
      if (!(await this.collectPending())) return;
    }

    if (!this.dry) this.writeWorkbook();
    this.summary();
  }

  /** --fresh[=student]: grade again from the start, pages included. Once per run, before any round. */
  private applyFresh() {
    if (!flag("fresh") || this.dry) return;
    const who = flagValue("fresh");
    for (const c of this.classes) {
      for (const s of c.students) {
        if (who !== null && who !== s.name) continue;
        Object.assign(this.state.classes[c.name].students[s.name], { status: "pending", attempts: 0, errors: undefined, answered: false });
        this.refresh.add(`${c.name}/${s.name}`);
      }
    }
    this.save();
  }

  /** Read every submitted batch that has ended. False when one is still running and the run should stop here. */
  private async collectPending(): Promise<boolean> {
    for (const p of [...this.state.pending]) {
      const schemaOf = (id: string) => (p.requests[id] ? (p.requests[id].student ? GRADE_SCHEMA : SCHEME_SCHEMA) : null);
      if (!this.noWait) log(`Collecting batch ${p.batchId} (most end within the hour; it is safe to stop and run again later)...`);
      const results = await collectBatch(this.provider, p.batchId, schemaOf, { wait: !this.noWait, log, pollMs: 60_000 });
      if (results === "running") {
        log(`Batch ${p.batchId} is still running. Run the same command again later to collect it.`);
        return false;
      }
      for (const r of results) this.take(p.requests[r.id], r, true);
      this.state.pending = this.state.pending.filter((x) => x.batchId !== p.batchId);
      this.save();
    }
    return true;
  }

  private take(meta: Meta, r: Result, batch: boolean) {
    if (r.usage && this.state.price) this.state.spent += cost(r.usage, this.state.price, batch);
    if (meta.student) this.takeGrade(meta.cls, meta.student, r);
    else this.takeScheme(meta.cls, r);
  }

  private takeScheme(cls: string, r: Result) {
    const c = this.byName(cls);
    if (!c) return;
    const cs = this.state.classes[cls];
    cs.schemeAttempts = (cs.schemeAttempts ?? 0) + 1;
    if (!r.ok) {
      log(`! ${cls}: the scheme draft failed (${r.error}).${cs.schemeAttempts < MAX_ATTEMPTS ? " Asking again." : " Not asking again: write scheme.json by hand, or delete schemeAttempts in state.json to retry."}`);
      return;
    }
    const scheme = r.json as Scheme;
    writeFileSync(this.schemePath(c), JSON.stringify(scheme, null, 2) + "\n");
    writeFileSync(join(this.classDir(c), "scheme.md"), schemeMarkdown(scheme));
    this.state.classes[cls].scheme = "drafted";
    const check = validateScheme(scheme);
    if (flag("auto-approve")) {
      const total = Number(flagValue("total"));
      const auto = Number.isFinite(total) && total > 0 ? autoApproval(scheme, total) : { ok: false as const, reason: "no --total=N given" };
      if (auto.ok) {
        cs.scheme = "approved";
        cs.approvedHash = sha256(readFileSync(this.schemePath(c), "utf8"));
        log(`\n${cls}: scheme drafted and approved (--auto-approve: it checks out and adds up to ${total}). Read ${join(this.classDir(c), "scheme.md")}`);
        return;
      }
      log(`\n! ${cls}: the scheme was not approved automatically: ${auto.reason}.`);
    }
    log(`\n${cls}: scheme drafted. Read ${join(this.classDir(c), "scheme.md")}`);
    if (!check.ok) log(`  It does not pass its checks yet; fix scheme.json:\n${check.errors.map((e) => `  - ${e}`).join("\n")}`);
    log(`  Fix anything in scheme.json, then run again with --approve=${cls}`);
  }

  private approve() {
    const which = flag("approve") ? flagValue("approve") : undefined;
    for (const c of this.classes) {
      const cs = this.state.classes[c.name];
      if (!existsSync(this.schemePath(c))) continue;
      const text = readFileSync(this.schemePath(c), "utf8");
      if (cs.scheme === "none") {
        cs.scheme = schemeStateWithFile(cs.scheme);
        log(`${c.name}: using the scheme.json already in ${this.classDir(c)} instead of drafting one.`);
      }
      if (cs.scheme === "approved" && cs.approvedHash !== sha256(text)) {
        cs.scheme = "drafted";
        log(`! ${c.name}: scheme.json changed after it was approved. Check it and approve it again.`);
      }
      const wanted = which === null ? true : which === undefined ? false : which === c.name;
      if (!wanted || cs.scheme !== "drafted") continue;
      const check = validateScheme(JSON.parse(text));
      if (!check.ok) {
        log(`! ${c.name}: the scheme cannot be approved yet:\n${check.errors.map((e) => `  - ${e}`).join("\n")}`);
        continue;
      }
      cs.scheme = "approved";
      cs.approvedHash = sha256(text);
      log(`${c.name}: scheme approved.`);
    }
    this.save();
  }

  /** Prepare a folder's scans into pages/ + grid/ with pages.py; returns each page's size and ink. */
  private prepare(dir: string, sourceDir: string, files: string[], fresh: boolean) {
    const pagesJson = join(dir, "pages", "pages.json");
    if (fresh || !existsSync(pagesJson)) {
      rmSync(dir, { recursive: true, force: true });
      mkdirSync(join(dir, "scans"), { recursive: true });
      files.forEach((f, i) => {
        const ext = f.slice(f.lastIndexOf(".")).toLowerCase();
        copyFileSync(join(sourceDir, f), join(dir, "scans", `${String(i + 1).padStart(2, "0")}${ext}`));
      });
      runPages("prepare", dir);
    }
    const sizes = JSON.parse(readFileSync(pagesJson, "utf8")) as { page: number; width: number; height: number }[];
    const ink = runPages("ink", dir) as { page: number; ink: number }[];
    return sizes.map((s) => ({ ...s, ink: ink.find((i) => i.page === s.page)?.ink ?? 1 }));
  }

  private images(dir: string, sub: "pages" | "grid", pages: number[]): PageImage[] {
    return pages.map((page) => ({
      page,
      base64: readFileSync(join(dir, sub, `${String(page).padStart(2, "0")}.jpg`)).toString("base64"),
    }));
  }

  private schemeRequests() {
    const out: { job: Job; meta: Meta }[] = [];
    this.classes.forEach((c, ci) => {
      const cs = this.state.classes[c.name];
      if (cs.scheme !== "none" || this.isPending(c.name) || (cs.schemeAttempts ?? 0) >= MAX_ATTEMPTS) return;
      const dir = join(this.classDir(c), "paper");
      const pages = this.prepare(dir, join(this.root, ...c.path), [c.paper], false);
      const job = schemeJob({ id: `s-${ci}`, rules: this.rules, pages: this.images(dir, "pages", pages.map((p) => p.page)) });
      if (this.dry) this.estimate(`${c.name}: scheme draft (${pages.length} paper pages)`, job, pages, DRY_OUTPUT_TOKENS.scheme, false);
      out.push({ job, meta: { cls: c.name } });
    });
    return out;
  }

  private gradeRequests() {
    const out: { job: Job; meta: Meta }[] = [];
    this.classes.forEach((c, ci) => {
      const cs = this.state.classes[c.name];
      const approved = cs.scheme === "approved";
      if (!approved) {
        if (cs.scheme === "drafted" && !this.told.has(c.name)) log(`${c.name}: waiting for the scheme to be approved (--approve=${c.name}).`);
        this.told.add(c.name);
        if (!this.dry) return;
      }
      // --dry before approval prices the sheets against a stand-in scheme of typical length.
      const scheme: Scheme = approved
        ? (JSON.parse(readFileSync(this.schemePath(c), "utf8")) as Scheme)
        : { title: "", totalMarks: 0, questions: [], choices: [], judgmentCalls: [] };
      let first = true;
      c.students.forEach((s, si) => {
        const st = cs.students[s.name];
        if (this.isPending(c.name, s.name)) return;
        if (st.status !== "pending" && st.status !== "retry") return;
        const dir = this.studentDir(c, s);
        const key = `${c.name}/${s.name}`;
        const pages = this.prepare(dir, join(this.root, ...s.path), s.scans, this.refresh.delete(key));
        const sent = pages.filter((p) => !isBlankPage(p.ink)).map((p) => p.page);
        st.blankPages = pages.filter((p) => isBlankPage(p.ink)).map((p) => p.page);
        const answerPath = join(dir, "answer.json");
        const retry =
          st.status === "retry" && st.answered && st.errors?.length && existsSync(answerPath)
            ? { previous: readFileSync(answerPath, "utf8"), errors: st.errors }
            : undefined;
        const job = gradeJob({ id: `g-${ci}-${si}-${st.attempts}`, rules: this.rules, scheme, pages: this.images(dir, "grid", sent), retry });
        if (this.dry) {
          const label = `${c.name} / ${s.name}: ${sent.length} page(s)${st.blankPages.length ? `, ${st.blankPages.length} blank left out` : ""}`;
          this.estimate(label, job, pages.filter((p) => sent.includes(p.page)), DRY_OUTPUT_TOKENS.sheet, !first, approved ? 0 : DRY_SCHEME_TOKENS);
          first = false;
        }
        out.push({ job, meta: { cls: c.name, student: s.name } });
      });
    });
    this.save();
    return out;
  }

  private isPending(cls: string, student?: string) {
    return this.state.pending.some((p) => Object.values(p.requests).some((m) => m.cls === cls && m.student === student));
  }

  private dryTotal = 0;
  private estimate(label: string, job: Job, pages: { width: number; height: number }[], outTokens: number, cacheHit: boolean, extraCached = 0) {
    // Image tokens are counted Claude's way; other providers count differently, so for them this is rough.
    const fresh = pages.reduce((t, p) => t + imageTokens(p.width, p.height), 0) + 200;
    const system = Math.ceil((job.instructions.length + (job.shared?.length ?? 0)) / 4) + extraCached;
    const none = { cacheRead: 0, cacheWrite1h: 0, cacheWrite5m: 0 };
    // Every sheet of a class starts with the same rules and scheme: the first writes them to the
    // cache (Claude: 1 hour, 2x), the rest read them cheaply. A scheme draft shares nothing.
    const usage: Usage =
      job.shared === null
        ? { ...none, input: fresh + system, output: outTokens }
        : cacheHit
          ? { ...none, input: fresh, output: outTokens, cacheRead: system }
          : this.provider.writesCache
            ? { ...none, input: fresh, output: outTokens, cacheWrite1h: system }
            : { ...none, input: fresh + system, output: outTokens };
    const price = this.state.price;
    const dollars = price ? cost(usage, price, !this.oneByOne) : null;
    if (dollars !== null) this.dryTotal += dollars;
    log(`  [dry] ${label}: ~${fresh + system} tokens in, ~${outTokens} out, ${dollars === null ? "no price (--price)" : `~${usd(dollars)}`}`);
  }

  private takeGrade(cls: string, student: string, r: Result) {
    const c = this.byName(cls);
    const s = c?.students.find((x) => x.name === student);
    if (!c || !s) return;
    const st = this.state.classes[cls].students[student];
    st.attempts += 1;
    const dir = this.studentDir(c, s);
    const giveUp = (errors: string[], answered: boolean) => {
      st.status = st.attempts >= MAX_ATTEMPTS ? "failed" : "retry";
      st.errors = errors;
      st.answered = answered;
      log(`${st.status === "failed" ? "!" : "~"} ${cls} / ${student}: ${st.status === "failed" ? "needs a person" : "retrying"}: ${errors[0]}${errors.length > 1 ? ` (+${errors.length - 1} more)` : ""}`);
    };
    if (!r.ok) return giveUp([r.error], false);

    writeFileSync(join(dir, "answer.json"), JSON.stringify(r.json, null, 2) + "\n");
    const done = this.markSheet(c, s, st, r.json as ModelGrade);
    if (!done.ok) return giveUp(done.errors, true);
    log(`  ${cls} / ${student}: ${done.total}/${done.max}${done.checkThese.length ? `, ${done.checkThese.length} to check` : ""}`);
  }

  /**
   * Check one sheet's answer against the scheme and, when it passes, write
   * grade.json, draw the marked pages and the report PDF, and copy the report
   * into the student's folder. Used for a fresh answer and by --resplit.
   */
  private markSheet(c: ClassGroup, s: Student, st: State["classes"][string]["students"][string], output: ModelGrade) {
    const dir = this.studentDir(c, s);
    const scheme = JSON.parse(readFileSync(this.schemePath(c), "utf8")) as Scheme;
    const pageCount = (JSON.parse(readFileSync(join(dir, "pages", "pages.json"), "utf8")) as unknown[]).length;
    const sentPages = Array.from({ length: pageCount }, (_, i) => i + 1).filter((p) => !(st.blankPages ?? []).includes(p));
    const result = gradeSheet({ scheme, output, pageCount, sentPages });
    if (!result.ok) return { ok: false as const, errors: result.errors };

    writeFileSync(join(dir, "grade.json"), JSON.stringify(result.gradeFile, null, 2) + "\n");
    // An approved scheme adds up to the paper's total, so nothing is ever left out of the bars.
    const rows = chapterStrength(
      scheme,
      result.check.grade.rows.map((r) => ({ label: r.printedNumber, outcome: r.outcome, awarded: r.awarded })),
      this.chaptersFile(c)?.chapters ?? {},
    );
    drawReport({ dir, title: scheme.title, totalMax: scheme.totalMarks, check: result.check, chapters: { rows, leftOut: 0 } });
    copyFileSync(join(dir, "preview", "report.pdf"), join(this.root, ...s.path, reportFileName(s.name)));

    Object.assign(st, { status: "graded", errors: undefined, total: result.check.grade.totalAwarded, checkThese: result.checkThese });
    return { ok: true as const, total: result.check.grade.totalAwarded, max: scheme.totalMarks, checkThese: result.checkThese };
  }

  /**
   * --resplit: split the two-page photos of every graded sheet and move its
   * marks (pages.py resplit), then rebuild its marks and report from the answer
   * it was graded with. Makes no API call. A sheet whose rebuilt total differs,
   * or whose moved marks fail the checker, is put back exactly as it was.
   */
  async resplit() {
    let changed = 0;
    for (const c of this.classes) {
      const cs = this.state.classes[c.name];
      for (const s of c.students) {
        const st = cs.students[s.name];
        const dir = this.studentDir(c, s);
        if (st.status !== "graded" || !existsSync(join(dir, "answer.json"))) continue;
        const backup = `${dir}.before-resplit`;
        rmSync(backup, { recursive: true, force: true });
        cpSync(dir, backup, { recursive: true });
        const was = { total: st.total, blankPages: st.blankPages, checkThese: st.checkThese };
        const restore = (why: string) => {
          rmSync(dir, { recursive: true, force: true });
          cpSync(backup, dir, { recursive: true });
          Object.assign(st, was, { status: "graded" });
          log(`! ${c.name} / ${s.name}: left as it was: ${why}`);
        };
        try {
          const r = runPages("resplit", dir) as { before: number; after: number; moved: number };
          if (r.before === r.after) {
            log(`  ${c.name} / ${s.name}: no two-page photo`);
            continue;
          }
          const ink = runPages("ink", dir) as { page: number; ink: number }[];
          st.blankPages = ink.filter((p) => isBlankPage(p.ink)).map((p) => p.page);
          const done = this.markSheet(c, s, st, JSON.parse(readFileSync(join(dir, "answer.json"), "utf8")) as ModelGrade);
          if (!done.ok) restore(done.errors[0]);
          else if (done.total !== was.total) restore(`the rebuilt total ${done.total} is not the graded ${was.total}`);
          else {
            changed++;
            log(`  ${c.name} / ${s.name}: ${r.before} photos -> ${r.after} pages, ${r.moved} marks moved, still ${done.total}/${done.max}`);
          }
        } catch (e) {
          restore((e as Error).message);
        } finally {
          rmSync(backup, { recursive: true, force: true });
        }
      }
    }
    this.save();
    if (changed) this.writeWorkbook();
    log(`${changed} sheet(s) split. No API call was made.`);
  }

  private chaptersFile(c: ClassGroup): ChaptersFile | null {
    return existsSync(this.chaptersPath(c)) ? (JSON.parse(readFileSync(this.chaptersPath(c), "utf8")) as ChaptersFile) : null;
  }

  /** Give every approved scheme its chapters before its sheets are marked. A class already tagged whole is left alone. */
  private async tagChapters() {
    for (const c of this.classes) {
      const cs = this.state.classes[c.name];
      if (cs.scheme !== "approved") continue;
      const have = this.chaptersFile(c);
      const scheme = JSON.parse(readFileSync(this.schemePath(c), "utf8")) as Scheme;
      if (have && scheme.questions.every((q) => q.number in have.chapters)) continue;
      const bank = this.state.bank ?? (have ? { exam: have.exam, subject: have.subject } : null);
      if (!bank) {
        log(`! ${c.name}: no chapters, so its reports would have no chapter-wise strength. Run again with --exam="<bank exam name>" --subject=<name> (sheets already graded: add --chapters).`);
        continue;
      }
      await this.tagClass(c, scheme, bank);
    }
  }

  private bankRows = new Map<string, ReturnType<typeof loadBankRows>>();
  private async tagClass(c: ClassGroup, scheme: Scheme, bank: { exam: string; subject: string }) {
    const key = `${bank.exam} / ${bank.subject}`;
    if (!this.bankRows.has(key)) this.bankRows.set(key, loadBankRows(bank.exam, bank.subject));
    const m = keepHandTags(matchChapters(scheme.questions, await this.bankRows.get(key)!), this.chaptersFile(c)?.chapters ?? {});
    const file: ChaptersFile = { ...bank, ...m };
    writeFileSync(this.chaptersPath(c), JSON.stringify(file, null, 2) + "\n");
    log(`  ${c.name} (${key}): ${m.sitting ? `the ${m.sitting} paper` : "no sitting matched"}; ${scheme.questions.length - m.unmatched.length} of ${scheme.questions.length} questions have a chapter${m.unmatched.length ? `. None for ${m.unmatched.join(", ")}: write them into ${this.chaptersPath(c)}, then run --chapters` : ""}.`);
  }

  /**
   * --chapters: tag each class's scheme questions with their bank chapter
   * (chapters.json), then rebuild every graded sheet's marks and report from
   * the answer it was graded with, so its report gains the chapter bars. A
   * sheet whose rebuilt total differs from the graded one is left as it was.
   */
  async chapters() {
    let rebuilt = 0;
    for (const c of this.classes) {
      const cs = this.state.classes[c.name];
      if (cs?.scheme !== "approved") {
        log(`  ${c.name}: no approved scheme yet, skipped.`);
        continue;
      }
      const scheme = JSON.parse(readFileSync(this.schemePath(c), "utf8")) as Scheme;
      await this.tagClass(c, scheme, this.state.bank!);
      for (const s of c.students) {
        const st = cs.students[s.name];
        const dir = this.studentDir(c, s);
        if (st?.status !== "graded" || !existsSync(join(dir, "answer.json"))) continue;
        const was = st.total;
        const backup = `${dir}.before-chapters`;
        rmSync(backup, { recursive: true, force: true });
        cpSync(dir, backup, { recursive: true });
        try {
          const done = this.markSheet(c, s, st, JSON.parse(readFileSync(join(dir, "answer.json"), "utf8")) as ModelGrade);
          if (!done.ok || done.total !== was) {
            rmSync(dir, { recursive: true, force: true });
            cpSync(backup, dir, { recursive: true });
            Object.assign(st, { status: "graded", total: was });
            log(`! ${c.name} / ${s.name}: left as it was: ${done.ok ? `the rebuilt total ${done.total} is not the graded ${was}` : done.errors[0]}`);
          } else {
            rebuilt++;
            log(`    ${s.name}: report rebuilt, ${done.total}/${done.max}`);
          }
        } finally {
          rmSync(backup, { recursive: true, force: true });
        }
      }
    }
    this.save();
    log(`${rebuilt} report(s) rebuilt. The bank was only read. No API call was made.`);
  }

  private writeWorkbook() {
    const sheets: { name: string; rows: (string | number)[][] }[] = [];
    const notes = [
      `Graded by grading:offline on ${dayLabel()} with ${this.grader()}. Spent so far: ${usd(this.state.spent)}.`,
      "The red marks on each graded PDF were placed by the model, unseen by a person: look through the PDFs before handing them out.",
      "",
    ];
    for (const c of this.classes) {
      const cs = this.state.classes[c.name];
      if (cs.scheme !== "approved") continue;
      const scheme = JSON.parse(readFileSync(this.schemePath(c), "utf8")) as Scheme;
      const results: StudentResult[] = c.students.map((s) => {
        const st = cs.students[s.name];
        if (st.status === "graded") {
          const g = JSON.parse(readFileSync(join(this.studentDir(c, s), "grade.json"), "utf8")) as { grades: { position: number; outcome: string; awarded: number | null }[] };
          const rows = g.grades.map((x) => ({ printedNumber: scheme.questions[x.position - 1].number, outcome: x.outcome as "scored", awarded: x.awarded }));
          return { name: s.name, kind: "graded", rows, total: st.total ?? 0, checkThese: st.checkThese ?? [] };
        }
        return { name: s.name, kind: "failed", reason: st.status === "failed" ? (st.errors ?? ["unknown"]).join(" ") : "not graded yet" };
      });
      sheets.push({ name: c.name, rows: classSheetRows(scheme, results) });
      notes.push(`${c.name}: ${scheme.title}, total ${scheme.totalMarks}.`);
      scheme.judgmentCalls.forEach((j) => notes.push(`  Judgment call: ${j}`));
      const blanks = c.students.filter((s) => cs.students[s.name].blankPages?.length);
      blanks.forEach((s) => notes.push(`  ${s.name}: page(s) ${cs.students[s.name].blankPages!.join(", ")} looked empty and were not marked.`));
      notes.push("");
    }
    if (sheets.length === 0) return;
    const path = join(this.root, `${basename(this.root)} - marks.xlsx`);
    try {
      writeWorkbook(path, sheets, notes);
      log(`\nWorkbook: ${path}`);
    } catch (e) {
      const alt = path.replace(/\.xlsx$/, " (new).xlsx");
      writeWorkbook(alt, sheets, notes);
      log(`\n! ${path} could not be written (${(e as Error).message}; open in Excel?). Wrote ${alt} instead.`);
    }
  }

  private summary() {
    if (this.dry) {
      const guess = this.provider.name === "anthropic" ? "outputs are a rough guess" : `outputs and ${this.provider.label}'s image counts are rough guesses`;
      const total = this.state.price ? `~${usd(this.dryTotal)} (${guess})` : `unknown: pass --price=IN,OUT[,CACHED] from ${this.provider.label}'s pricing page`;
      log(`\n[dry] Nothing was sent. Estimated cost of what would be sent now: ${total}.`);
      return;
    }
    for (const c of this.classes) {
      const sts = Object.values(this.state.classes[c.name].students);
      const n = (k: StudentState["status"]) => sts.filter((s) => s.status === k).length;
      log(`${c.name}: scheme ${this.state.classes[c.name].scheme}; ${n("graded")} graded, ${n("failed")} need a person, ${n("pending") + n("retry")} not done.`);
    }
    log(`Spent so far on this test: ${usd(this.state.spent)}.`);
  }
}

main().catch(fail);
