/**
 * npm run grading:offline -- "<test folder>" [--approve[=class]] [--dry] [--fresh[=student]] [--no-wait] [--model=] [--effort=]
 *
 * Grades a folder of scanned school-test answer sheets with Claude through the
 * Batch API, unattended, and leaves a graded PDF in each student's folder plus
 * a class marks workbook. Runbook: scripts/grading/OFFLINE.md.
 *
 * Every run moves things on as far as they can go and stops:
 *   1. a class with no scheme: Claude drafts one from the question paper, then
 *      the run STOPS for the owner to read scheme.md and run again with --approve;
 *   2. an approved class: every sheet not yet graded is marked in one batch, each
 *      answer checked by the online lane's checker; a failure is retried once with
 *      the problems named, then left for a person ("check these");
 *   3. graded sheets get their red marks drawn and a report PDF; the workbook is
 *      rewritten.
 * State lives in grading-inbox/offline/<test>/state.json (gitignored), so a run
 * that is stopped, or started with --no-wait, picks up its batches next time.
 * Student names never go to the API: requests are numbered.
 */
import { config } from "dotenv";
config({ path: ".env.local", override: true });
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { basename, join, resolve } from "node:path";
import { reportPayload } from "../../../src/lib/answerSheets/marking";
import { INBOX, fail, runPages } from "../inbox";
import {
  DEFAULT_EFFORT,
  DEFAULT_MODEL,
  batchCost,
  gradeRequest,
  gradingRules,
  imageTokens,
  isBlankPage,
  readBatchLine,
  schemeRequest,
  usd,
  type BatchParams,
  type LineResult,
  type PageImage,
  type Usage,
} from "./api";
import { batchResultLines, batchStatus, createBatch, waitForBatch } from "./batch";
import { discoverTest, reportFileName, type ClassGroup, type Student, type Tree } from "./folder";
import { gradeSheet, type ModelGrade } from "./grading";
import { schemeMarkdown, validateScheme, type Scheme } from "./scheme";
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
};
type ClassState = {
  scheme: "none" | "drafted" | "approved";
  schemeAttempts?: number;
  approvedHash?: string;
  students: Record<string, StudentState>;
};
type Pending = { batchId: string; requests: Record<string, { cls: string; student?: string }> };
type State = { model: string; effort: string; spent: number; pending: Pending[]; classes: Record<string, ClassState> };

const MAX_ATTEMPTS = 2;
/** Rough output per sheet (thinking + the grade) for --dry. Measured figures replace it after a real run. */
const DRY_OUTPUT_TOKENS = { scheme: 12_000, sheet: 8_000 };
/** For --dry before a scheme exists: a 20-question scheme with model answers runs about this long. */
const DRY_SCHEME_TOKENS = 5_000;

const args = process.argv.slice(2);
const flag = (name: string) => args.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
const flagValue = (name: string) => flag(name)?.split("=").slice(1).join("=") || null;
const log = (line: string) => console.log(line);

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x";
const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");
const gradedOn = () =>
  new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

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
  if (!folder) fail('Usage: npm run grading:offline -- "<test folder>" [--approve[=class]] [--dry] [--fresh[=student]] [--no-wait]');
  const root = resolve(folder);
  if (!existsSync(root) || !statSync(root).isDirectory()) fail(`Not a folder: ${root}`);

  const { classes, warnings } = discoverTest(readTree(root));
  warnings.forEach((w) => log(`! ${w}`));
  if (classes.length === 0) fail("No class found: a class folder holds the question paper PDF and one folder per student.");

  const work = join(INBOX, "offline", slug(basename(root)));
  mkdirSync(work, { recursive: true });
  const statePath = join(work, "state.json");
  const state: State = existsSync(statePath)
    ? JSON.parse(readFileSync(statePath, "utf8"))
    : { model: flagValue("model") ?? DEFAULT_MODEL, effort: flagValue("effort") ?? DEFAULT_EFFORT, spent: 0, pending: [], classes: {} };
  if (flagValue("model")) state.model = flagValue("model")!;
  if (flagValue("effort")) state.effort = flagValue("effort")!;
  const save = () => writeFileSync(statePath, JSON.stringify(state, null, 2) + "\n");

  const ctx = new Run(root, work, classes, state, save);
  return ctx.go();
}

class Run {
  private rules = gradingRules(readFileSync(join("scripts", "grading", "GRADING.md"), "utf8"));
  private dry = Boolean(flag("dry"));
  private noWait = Boolean(flag("no-wait"));
  /** Students whose pages are prepared afresh (--fresh), once. */
  private refresh = new Set<string>();
  private told = new Set<string>();

  constructor(
    private root: string,
    private work: string,
    private classes: ClassGroup[],
    private state: State,
    private save: () => void,
  ) {
    for (const c of classes) {
      const cs = (state.classes[c.name] ??= { scheme: "none", students: {} });
      for (const s of c.students) cs.students[s.name] ??= { status: "pending", attempts: 0 };
    }
  }

  private classDir = (c: ClassGroup) => join(this.work, slug(c.name));
  private studentDir = (c: ClassGroup, s: Student) => join(this.classDir(c), "students", slug(s.name));
  private schemePath = (c: ClassGroup) => join(this.classDir(c), "scheme.json");
  private byName = (name: string) => this.classes.find((c) => c.name === name);

  async go() {
    log(`Model ${this.state.model}, effort ${this.state.effort}. Work folder: ${this.work}`);
    if (!(await this.collectPending())) return;
    this.approve();
    this.applyFresh();

    // Rounds: a scheme batch and a grading batch, then retries, until nothing is left to send.
    for (let round = 0; round < MAX_ATTEMPTS + 1; round++) {
      const requests = [...this.schemeRequests(), ...this.gradeRequests()];
      if (requests.length === 0 || this.dry) break;
      const map: Pending["requests"] = {};
      for (const r of requests) map[r.custom_id] = r.meta;
      const batchId = await createBatch(requests.map(({ custom_id, params }) => ({ custom_id, params })));
      this.state.pending.push({ batchId, requests: map });
      this.save();
      log(`Sent batch ${batchId}: ${requests.length} request(s).`);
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
      let batch = await batchStatus(p.batchId);
      if (batch.processing_status !== "ended") {
        if (this.noWait) {
          log(`Batch ${p.batchId} is still running. Run the same command again later to collect it.`);
          return false;
        }
        log(`Waiting for batch ${p.batchId} (most end within the hour; it is safe to stop and run again later)...`);
        batch = await waitForBatch(p.batchId, log);
      }
      for (const line of await batchResultLines(batch)) {
        const r = readBatchLine(line);
        const meta = p.requests[r.id];
        if (!meta) continue;
        if (r.usage) this.state.spent += batchCost(r.usage, this.state.model);
        if (meta.student) this.takeGrade(meta.cls, meta.student, r);
        else this.takeScheme(meta.cls, r);
      }
      this.state.pending = this.state.pending.filter((x) => x.batchId !== p.batchId);
      this.save();
    }
    return true;
  }

  private takeScheme(cls: string, r: LineResult) {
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
    const out: { custom_id: string; params: BatchParams; meta: { cls: string } }[] = [];
    this.classes.forEach((c, ci) => {
      const cs = this.state.classes[c.name];
      if (cs.scheme !== "none" || this.isPending(c.name) || (cs.schemeAttempts ?? 0) >= MAX_ATTEMPTS) return;
      const dir = join(this.classDir(c), "paper");
      const pages = this.prepare(dir, join(this.root, ...c.path), [c.paper], false);
      const params = schemeRequest({ rules: this.rules, pages: this.images(dir, "pages", pages.map((p) => p.page)), model: this.state.model, effort: this.state.effort });
      if (this.dry) this.estimate(`${c.name}: scheme draft (${pages.length} paper pages)`, params, pages, DRY_OUTPUT_TOKENS.scheme, false);
      out.push({ custom_id: `s-${ci}`, params, meta: { cls: c.name } });
    });
    return out;
  }

  private gradeRequests() {
    const out: { custom_id: string; params: BatchParams; meta: { cls: string; student: string } }[] = [];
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
        const params = gradeRequest({ rules: this.rules, scheme, pages: this.images(dir, "grid", sent), model: this.state.model, effort: this.state.effort, retry });
        if (this.dry) {
          const label = `${c.name} / ${s.name}: ${sent.length} page(s)${st.blankPages.length ? `, ${st.blankPages.length} blank left out` : ""}`;
          this.estimate(label, params, pages.filter((p) => sent.includes(p.page)), DRY_OUTPUT_TOKENS.sheet, !first, approved ? 0 : DRY_SCHEME_TOKENS);
          first = false;
        }
        out.push({ custom_id: `g-${ci}-${si}-${st.attempts}`, params, meta: { cls: c.name, student: s.name } });
      });
    });
    this.save();
    return out;
  }

  private isPending(cls: string, student?: string) {
    return this.state.pending.some((p) => Object.values(p.requests).some((m) => m.cls === cls && m.student === student));
  }

  private dryTotal = 0;
  private estimate(
    label: string,
    params: BatchParams,
    pages: { width: number; height: number }[],
    outTokens: number,
    cacheHit: boolean,
    extraCached = 0,
  ) {
    const img = pages.reduce((t, p) => t + imageTokens(p.width, p.height), 0);
    // The cache mark covers everything before it: with a marked block, the whole system prompt is cached.
    const systemTokens = params.system.reduce((t, b) => t + Math.ceil(b.text.length / 4), extraCached);
    const marked = params.system.some((b) => b.cache_control);
    const cached = marked ? systemTokens : 0;
    const plain = (marked ? 0 : systemTokens) + img + 200;
    // The first sheet of a class writes the cache (1 hour, 2x); the rest read it (0.1x).
    const usage: Usage = cacheHit
      ? { input_tokens: plain, output_tokens: outTokens, cache_read_input_tokens: cached }
      : { input_tokens: plain, output_tokens: outTokens, cache_creation_input_tokens: cached, cache_creation: { ephemeral_1h_input_tokens: cached } };
    const cost = batchCost(usage, this.state.model);
    this.dryTotal += cost;
    log(`  [dry] ${label}: ~${img + plain + cached} tokens in, ~${outTokens} out, ~${usd(cost)}`);
  }

  private takeGrade(cls: string, student: string, r: LineResult) {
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
    const scheme = JSON.parse(readFileSync(this.schemePath(c), "utf8")) as Scheme;
    const pageCount = (JSON.parse(readFileSync(join(dir, "pages", "pages.json"), "utf8")) as unknown[]).length;
    const sentPages = Array.from({ length: pageCount }, (_, i) => i + 1).filter((p) => !(st.blankPages ?? []).includes(p));
    const result = gradeSheet({ scheme, output: r.json as ModelGrade, pageCount, sentPages });
    if (!result.ok) return giveUp(result.errors, true);

    writeFileSync(join(dir, "grade.json"), JSON.stringify(result.gradeFile, null, 2) + "\n");
    const preview = join(dir, "preview");
    rmSync(preview, { recursive: true, force: true });
    mkdirSync(preview, { recursive: true });
    writeFileSync(join(preview, "marks.json"), result.check.payloadJson);
    runPages("draw", dir);
    const payload = reportPayload({ title: scheme.title, gradedOn: gradedOn(), totalMax: scheme.totalMarks, check: result.check });
    writeFileSync(join(preview, "report.json"), JSON.stringify(payload));
    runPages("report", dir);
    copyFileSync(join(preview, "report.pdf"), join(this.root, ...s.path, reportFileName(s.name)));

    Object.assign(st, { status: "graded", errors: undefined, total: result.check.grade.totalAwarded, checkThese: result.checkThese });
    log(`  ${cls} / ${student}: ${result.check.grade.totalAwarded}/${scheme.totalMarks}${result.checkThese.length ? `, ${result.checkThese.length} to check` : ""}`);
  }

  private writeWorkbook() {
    const sheets: { name: string; rows: (string | number)[][] }[] = [];
    const notes = [
      `Graded by grading:offline on ${gradedOn()} with ${this.state.model} (effort ${this.state.effort}). Spent so far: ${usd(this.state.spent)}.`,
      "The red marks on each graded PDF were placed by Claude, unseen by a person: look through the PDFs before handing them out.",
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
      log(`\n[dry] Nothing was sent. Estimated cost of what would be sent now: ~${usd(this.dryTotal)} (outputs are a rough guess).`);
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
