/**
 * `npm run ingest:touchpoints -- --exam=<slug> [--with-private]` (PYQ_TOUCHPOINTS.md, 2026-12-02).
 *
 * Read-only. For one exam, reports the touchpoints that no daily prod-contract
 * test watches and that an ingest or a correction leaves stale:
 *   - sittings (source files) no published mock or paper carries
 *   - homework plans behind the bank (the homework:coverage core)
 *   - ebooks built before the exam's newest question
 *   - whether this exam has question pages (its wave), and years they leave out
 *   - blog articles and V's facts whose year ranges end before the newest sitting
 *   - exam-twin runs with questions not yet compared (the twins:pending rule),
 *     and this exam's subjects that no twin plan covers
 *   - PYQs in this exam's /notes chapters with no concept tag (lib/notesUntagged.ts),
 *     and any chapter above the daily check's baseline
 *   - the commands this exam's other touchpoints need (matrices, intros)
 * `--with-private` counts committed-but-unpublished rows too, to see what a publish
 * WILL leave stale before it happens.
 *
 * Triage, exits 0: a hit is a question to look at (a sitting can be held out of
 * mocks on purpose). Run from the MAIN checkout (it reads .env.local there).
 * Limits: questions carry no updated_at and no publish time, so a fix made in
 * place, or a publish after an ebook build, is not seen by the ebook check.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getExamBySlug } from "../src/lib/exam/examContext";
import { QUESTION_PAGE_PILOT, questionPageStatus } from "../src/lib/questionPages/pilot";
import { describeUnplanned, readPlanCoverage, readPlanFiles } from "./lib/homeworkCoverage";
import { pendingWork } from "../src/lib/crossExam/pending";
import { PLAN_DIR, currentIds, doneSets, readPlan, runRefs } from "./cross-exam/bank";
import { overBaseline } from "./lib/notesUntagged";
import { loadUntaggedCounts, readBaseline } from "./lib/notesUntaggedLoad";
import {
  pilotYearsMissing,
  staleBuilds,
  staleYearRanges,
  subjectsWithoutTwinPlan,
  textClaims,
  twinPlansFor,
  uncoveredSources,
} from "./lib/ingestTouchpoints";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const PAGE = 1000;
const CHUNK = 200;

/** Guide matrices that are built from an exam's bank (CLAUDE.md commands). */
const MATRICES: Record<string, string[]> = {
  "mht-cet": ["mhtcet:matrix -- --check", "mhtcet:matrix -- --check --subject=Physics", "mhtcet:matrix -- --check --subject=Chemistry"],
  cds: ["cds:matrix -- --check"],
  "jee-mains": ["jee:matrix -- --check", "jee:matrix -- --check --subject=Chemistry", "jee:matrix -- --check --subject=Physics"],
};

async function pageAll<T>(fetchPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await fetchPage(from, from + PAGE - 1);
    if (error) throw new Error(error.message);
    out.push(...(data ?? []));
    if (!data || data.length < PAGE) return out;
  }
}

type QRow = { id: string; source_file: string | null; pyq_year: number | null; created_at: string; subject_id: string };

async function main() {
  const slug = process.argv.find((a) => a.startsWith("--exam="))?.split("=")[1];
  const withPrivate = process.argv.includes("--with-private");
  const exam = getExamBySlug(slug);
  if (!exam || !slug) throw new Error("usage: ingest:touchpoints -- --exam=<slug> [--with-private]");
  const client: SupabaseClient = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const { data: examRow, error: eErr } = await client.from("exams").select("id").eq("name", exam.examName).maybeSingle();
  if (eErr || !examRow) throw new Error(`exam row for ${exam.examName}: ${eErr?.message ?? "not found"}`);
  const examId = examRow.id as string;

  const rows = await pageAll<QRow>((a, b) => {
    let q = client.from("questions").select("id,source_file,pyq_year,created_at,subject_id").eq("exam_id", examId).eq("question_kind", "pyq");
    if (!withPrivate) q = q.eq("visibility", "PUBLIC");
    return q.order("id").range(a, b);
  });
  const latestChange = rows.reduce<string | null>((m, r) => (!m || r.created_at > m ? r.created_at : m), null);
  const years = rows.map((r) => r.pyq_year).filter((y): y is number => typeof y === "number");
  const newestYear = years.length ? Math.max(...years) : null;

  console.log(`${exam.examName} (${slug}): ${rows.length} ${withPrivate ? "past-year rows, PRIVATE included" : "PUBLIC past-year rows"}`);
  console.log(`newest question created ${latestChange?.slice(0, 10) ?? "-"}, newest sitting year ${newestYear ?? "-"}\n`);

  // 1. Sittings no published mock or paper carries.
  const covered = new Set<string>();
  const mocks = await pageAll<{ questions: { questionId: string }[] }>((a, b) =>
    client.from("mock_tests").select("questions").eq("exam_id", examId).eq("status", "published").order("id").range(a, b),
  );
  for (const m of mocks) for (const q of m.questions ?? []) covered.add(q.questionId);
  const papers = await pageAll<{ id: string }>((a, b) =>
    client.from("board_papers").select("id").eq("exam_id", examId).eq("published", true).order("id").range(a, b),
  );
  for (let i = 0; i < papers.length; i += CHUNK) {
    const ids = papers.slice(i, i + CHUNK).map((p) => p.id);
    const items = await pageAll<{ question_id: string }>((a, b) =>
      client.from("board_paper_items").select("question_id").in("paper_id", ids).order("question_id").range(a, b),
    );
    for (const it of items) covered.add(it.question_id);
  }
  const unc = uncoveredSources(
    rows.filter((r) => r.source_file).map((r) => ({ id: r.id, sourceFile: r.source_file as string })),
    covered,
  );
  console.log(`MOCKS/PAPERS  ${mocks.length} published mocks, ${papers.length} published papers`);
  if (unc.length === 0) console.log("  every sitting is carried");
  for (const u of unc) console.log(`  not carried: ${u.sourceFile} (${u.missing} of ${u.total} rows in no mock or paper)`);

  // 2. Homework plans behind the bank.
  const plans = readPlanFiles().filter((p) => p.examName === exam.examName);
  console.log(`\nHOMEWORK  ${plans.length} plan file(s)`);
  for (const plan of plans) {
    const c = await readPlanCoverage(client, plan);
    if (c.unplanned.length) console.log(`  behind: ${c.slug}: ${describeUnplanned(c.unplanned)}  -> npm run homework:new -- ${c.slug}`);
  }

  // 3. Ebooks built before the newest question.
  const { data: ebooks, error: bErr } = await client.from("ebooks").select("slug,built_at").eq("active", true).like("slug", `${slug}-%`);
  if (bErr) throw new Error(bErr.message);
  const stale = staleBuilds((ebooks ?? []).map((e) => ({ slug: e.slug as string, builtAt: e.built_at as string | null })), latestChange);
  console.log(`\nEBOOKS  ${ebooks?.length ?? 0} live`);
  for (const e of stale) console.log(`  built before the newest question: ${e.slug} (${e.builtAt?.slice(0, 10) ?? "never"}) -> npm run ebooks:build -- --book=${e.slug}`);

  // 4. Question pages (QUESTION_PAGES_SPEC.md section 9).
  const entry = QUESTION_PAGE_PILOT.find((p) => p.examSlug === slug);
  const status = questionPageStatus(slug);
  const missing = pilotYearsMissing({ inPilot: !!entry, year: entry?.year ?? null }, years);
  const statusLine =
    status.kind === "live"
      ? `live, wave ${status.wave} (${entry?.year ?? "every year"})`
      : status.kind === "waiting"
        ? `wave ${status.wave}, not released yet`
        : status.kind === "excluded"
          ? `left out: ${status.reason}`
          : "NO WAVE: give this exam a wave or an exclusion in src/lib/questionPages/pilot.ts";
  console.log(`\nQUESTION PAGES  ${statusLine}`);
  if (missing.length) console.log(`  years the pages leave out: ${missing.join(", ")} (src/lib/questionPages/pilot.ts, owner's call)`);

  // 5. Prose: blog articles and V's facts.
  if (newestYear) {
    const { data: arts, error: aErr } = await client.from("articles").select("slug,body").eq("exam_slug", slug).eq("status", "published");
    if (aErr) throw new Error(aErr.message);
    console.log(`\nBLOG  ${arts?.length ?? 0} published article(s) for this exam`);
    for (const a of arts ?? []) {
      const body = String(a.body ?? "");
      const old = staleYearRanges(body, newestYear);
      const counts = textClaims(body).counts.length;
      if (old.length || counts) console.log(`  /blog/${a.slug}: ${counts} count(s)${old.length ? `, ranges ending before ${newestYear}: ${old.map((r) => r.text).join(", ")}` : ""}`);
    }
    const facts = readFileSync(join(__dirname, "..", "src", "lib", "chat", "facts.ts"), "utf8").split("\n");
    const hits = facts
      .map((line, i) => ({ line, n: i + 1 }))
      .filter(({ line }) => line.includes(exam.examName) && (staleYearRanges(line, newestYear).length > 0 || /\b20[12]\d\b/.test(line)));
    console.log(`\nV'S FACTS  ${hits.length} line(s) name this exam with a year (read each against ${newestYear})`);
    for (const h of hits) console.log(`  src/lib/chat/facts.ts:${h.n}`);
  }

  // 6. Exam twins: runs with questions not yet compared (the same rule as twins:pending).
  const twinPlans = readdirSync(PLAN_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((file) => ({ file, ...readPlan(join(PLAN_DIR, file)) }));
  const mine = twinPlansFor(twinPlans, exam.examName);
  const subjectIds = [...new Set(rows.map((r) => r.subject_id))];
  const subjectNames: string[] = [];
  if (subjectIds.length) {
    const { data: subs, error: sErr } = await client.from("subjects").select("name").in("id", subjectIds);
    if (sErr) throw new Error(sErr.message);
    subjectNames.push(...(subs ?? []).map((x) => x.name as string));
  }
  const unplanned = subjectsWithoutTwinPlan(subjectNames, twinPlans, exam.examName);
  console.log(`\nEXAM TWINS  ${mine.length} plan(s) name this exam`);
  let waiting = 0;
  for (const { side, plan } of mine) {
    for (const run of plan.runs) {
      const parts = pendingWork(await currentIds(client, runRefs(plan, run)), doneSets(run.slug));
      if (parts.length === 0) continue;
      waiting++;
      const n = parts.reduce((t, x) => t + x.targets.length * x.board.length, 0);
      console.log(`  ${run.slug} (${side} side): ${n} comparisons waiting -> npx tsx scripts/cross-exam/prep.ts --plan=scripts/cross-exam/pairs/${plan.file} --run=${run.slug}`);
    }
  }
  if (mine.length > 0 && waiting === 0) console.log("  every run is up to date");
  if (unplanned.length > 0 && mine.some((m) => m.side === "exam")) console.log(`  no twin plan for: ${unplanned.join(", ")}`);
  if (withPrivate) console.log("  (twin runs read PUBLIC questions only, so run this again after the publish)");
  if (mine.length > 0) console.log("  runbook: scripts/cross-exam/README.md");

  // 7. Concept tags (PYQ_TOUCHPOINTS.md step 8): untagged PYQs in this exam's /notes chapters are
  // missing from notes drills, mastery checkpoints and Check my basics. MHT-CET 2026 and SSC CGL
  // 2026 both went PUBLIC wholly untagged before this line existed.
  const untagged = await loadUntaggedCounts(client, { examId, withPrivate });
  const gaps = [...untagged].filter(([, c]) => c.untagged > 0).sort((a, b) => b[1].untagged - a[1].untagged);
  const over = overBaseline(untagged, readBaseline());
  console.log(`\nCONCEPT TAGS  ${untagged.size} notes chapter(s), ${gaps.reduce((n, [, c]) => n + c.untagged, 0)} untagged PYQ(s)`);
  if (untagged.size === 0) console.log("  this exam has no /notes chapters");
  else if (gaps.length === 0) console.log("  every PYQ in a notes chapter is tagged");
  for (const [route, c] of gaps.slice(0, 15)) console.log(`  ${String(c.untagged).padStart(4)} of ${String(c.total).padStart(4)}  ${route}`);
  if (gaps.length > 15) console.log(`  ... ${gaps.length - 15} more (npm run notes:untagged -- --all)`);
  if (over.length) console.log(`  ${over.length} chapter(s) above the baseline: the daily check fails until they are tagged -> scripts/notes-pipeline/jee/tag-chapter.ts, then npm run notes:untagged -- --update-baseline`);

  // 8. Touchpoints with their own command.
  console.log("\nRUN FOR THIS EXAM");
  for (const m of MATRICES[slug] ?? []) console.log(`  npm run ${m}`);
  console.log(`  npm run notes:intro -- ${slug}        (notes intro counts)`);
  console.log(`  npm run guide:prose                    (guide counts)`);
  console.log("  docs: CLAUDE.md exam table, CORPUS.md, MOCKS.md, the lane README (PYQ_TOUCHPOINTS.md section 3)");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
