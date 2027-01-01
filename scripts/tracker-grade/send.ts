/**
 * Send a graded written test's report to the tracker it came from.
 *
 *   npm run tracker-grade:send -- <testId>            # dry run: what would be sent
 *   npm run tracker-grade:send -- <testId> --apply    # draw, upload the pages, post the report
 *   ... --no-chapters                                 # a test on no bank chapter; refused without it
 *
 * Reads grading:offline's files for grading-inbox/tracker/<testId>/ and sends
 * every ROUND whose sheets are all graded or "needs a person" (graded in parts,
 * 2026-12-28: test.json lists which students came in which round; a sheet that
 * needs a person goes as unreadable, and the teacher types its total). A round
 * still being graded waits for the next run. Each graded sheet's
 * pages are drawn again WITHOUT the score marks (the tracker prints the final
 * marks there, so a teacher's change shows on the page), uploaded through the
 * tracker's signed upload links, and only then is the report posted. The
 * tracker re-checks all of it and refuses a report with a page missing. The
 * approved scheme is stored on the vault row, so a late round can be graded
 * against it after the local folder is gone.
 *
 * Runbook: scripts/tracker-grade/README.md. Contract: nda-tracker CROSS_APP_SYNC.md section 4.
 */
import { config } from "dotenv";
config({ path: ".env.local", override: true });
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { INBOX, runPages } from "../grading/inbox";
import { slug } from "../grading/offline/folder";
import type { Scheme } from "../grading/offline/scheme";
import { buildWrittenReport, chaptersProblem, markRoundSent, readyRounds, withoutScores, type PendingRound, type SheetInput } from "./core";
import { TRACKER_INBOX, admin, post, readTestFile, type Target, type TestFile } from "./pull";

type StudentState = { status: string; total?: number };
type OfflineState = { provider?: string; model: string; spent: number; classes: Record<string, { scheme: string; students: Record<string, StudentState> }> };

const readJson = <T>(path: string): T => JSON.parse(readFileSync(path, "utf8")) as T;

/** The sheet's pages drawn with every mark but the score, into <student>/tracker/preview/. */
function drawWithoutScores(studentDir: string): string[] {
  const out = join(studentDir, "tracker");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, "pages"), { recursive: true });
  mkdirSync(join(out, "preview"), { recursive: true });
  for (const f of readdirSync(join(studentDir, "pages")).filter((n) => /^\d+\.jpg$/.test(n))) {
    copyFileSync(join(studentDir, "pages", f), join(out, "pages", f));
  }
  writeFileSync(join(out, "preview", "marks.json"), withoutScores(readFileSync(join(studentDir, "preview", "marks.json"), "utf8")));
  return runPages("draw", out) as string[];
}

async function uploadPage(signedUrl: string, path: string) {
  const r = await fetch(signedUrl, { method: "PUT", headers: { "Content-Type": "image/jpeg", "x-upsert": "true" }, body: readFileSync(path) });
  if (!r.ok) throw new Error(`upload of ${path} failed: ${r.status} ${(await r.text()).slice(0, 120)}`);
}

type RoundLog = { round: number; sheets: number; regrade: boolean; pulledAt?: string; sentAt?: string; graded?: number; unreadable?: number };

async function main() {
  const testId = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const apply = process.argv.includes("--apply");
  if (!testId) throw new Error("Usage: npm run tracker-grade:send -- <testId> [--apply]");
  const folder = join(TRACKER_INBOX, testId);
  let test = readTestFile(testId);
  if (!test) throw new Error(`${folder} is not a pulled test (no test.json): run tracker-grade:pull -- --apply`);
  if (!test.pending.length) { console.log(`${test.name} (${testId}): every round pulled so far is sent.`); return; }

  const work = join(INBOX, "offline", slug(testId));
  if (!existsSync(join(work, "state.json"))) throw new Error(`Not graded yet: no ${join(work, "state.json")}. Run grading:offline on ${folder}.`);
  const state = readJson<OfflineState>(join(work, "state.json"));
  // The test folder is a single class sitting at the folder's top, named after the folder.
  const cls = state.classes[testId];
  const classDir = join(work, slug(testId));
  if (!cls || cls.scheme !== "approved") throw new Error(`The scheme is not approved yet (${cls?.scheme ?? "none"}): read ${join(classDir, "scheme.md")}.`);
  const scheme = readJson<Scheme>(join(classDir, "scheme.json"));

  const { ready, notReady } = readyRounds(test, (id) => cls.students[id]?.status);
  for (const w of notReady) console.log(`Round ${w.round} waits: not graded yet for ${w.waiting.join(", ")} (run grading:offline again).`);
  if (!ready.length) { console.log("No round is ready to send."); return; }

  const built = ready.map((round) => ({ round, report: reportFor(test!, round, cls, classDir, scheme) }));
  for (const { round, report } of built) {
    const graded = report.sheets.filter((x) => x.status === "graded");
    console.log(`${test.name} (${testId}), round ${round.round}${round.regrade ? " (sent back)" : ""}: ${graded.length} graded, ${report.sheets.length - graded.length} for the teacher to mark.`);
    for (const x of graded) console.log(`  ${x.lwsId}: ${cls.students[x.lwsId].total}/${test.maxMarks}, ${x.markedPages} page(s)`);
  }
  console.log(`Grader: ${state.provider ?? "anthropic"} ${state.model}; spent on this test so far: $${state.spent.toFixed(2)}.`);
  if (!apply) { console.log("\n[dry run] pass --apply to upload the pages and send the report(s)."); return; }

  const db = admin();
  const { data: target, error } = await db.from("tracker_sync_targets").select("org_id, tracker_url, shared_secret").eq("org_id", test.orgId).maybeSingle();
  if (error || !target) throw new Error(`no tracker for org ${test.orgId}: ${error?.message ?? "missing"}`);

  for (const { round, report } of built) {
    const graded = report.sheets.filter((x) => x.status === "graded");
    const drawn = new Map<string, string[]>();
    for (const x of graded) drawn.set(x.lwsId, drawWithoutScores(join(classDir, "students", slug(x.lwsId))));
    if (graded.length) {
      const pages = Object.fromEntries(graded.map((x) => [x.lwsId, x.markedPages]));
      const links = (await post(target as Target, { kind: "wt-upload-urls", testId, round: round.round, pages })) as { ok?: boolean; error?: string; uploads?: Record<string, { page: number; signedUrl: string }[]> };
      if (!links.ok || !links.uploads) throw new Error(`round ${round.round}: tracker gave no upload links: ${links.error}`);
      for (const x of graded) {
        const files = drawn.get(x.lwsId)!;
        for (const u of links.uploads[x.lwsId] ?? []) await uploadPage(u.signedUrl, files[u.page - 1]);
        console.log(`  ${x.lwsId}: ${files.length} page(s) uploaded`);
      }
    }
    const r = (await post(target as Target, report)) as { ok?: boolean; error?: string; errors?: string[] };
    if (!r.ok) throw new Error(`tracker refused round ${round.round}: ${r.error}\n${(r.errors ?? []).slice(0, 20).join("\n")}`);

    test = markRoundSent(test, round.round);
    writeFileSync(join(folder, "test.json"), JSON.stringify(test, null, 2) + "\n");
    await recordSent(db, test, round, { graded: graded.length, unreadable: report.sheets.length - graded.length }, scheme, state);
    console.log(`Round ${round.round} sent.`);
  }
  console.log(test.pending.length
    ? `Round(s) ${test.pending.map((p) => p.round).join(", ")} still to grade and send.`
    : "The teacher reviews it in the tracker; run tracker-grade:feedback after they publish.");
}

function reportFor(test: TestFile, round: PendingRound, cls: OfflineState["classes"][string], classDir: string, scheme: Scheme) {
  const sheets: SheetInput[] = [];
  for (const id of round.lwsIds) {
    const st = cls.students[id];
    const dir = join(classDir, "students", slug(id));
    if (st?.status === "graded") {
      const pageCount = readJson<unknown[]>(join(dir, "pages", "pages.json")).length;
      sheets.push({ lwsId: id, status: "graded", gradeFile: readJson(join(dir, "grade.json")), answer: readJson(join(dir, "answer.json")), pageCount });
    } else if (st?.status === "failed") {
      sheets.push({ lwsId: id, status: "failed" });
    }
  }
  const tagged = join(classDir, "chapters.json");
  const chapters = existsSync(tagged) ? readJson<{ chapters: Record<string, string | null> }>(tagged).chapters : undefined;
  const problem = chaptersProblem(chapters, join(TRACKER_INBOX, test.testId), process.argv.includes("--no-chapters"));
  if (problem) throw new Error(problem);
  const built = buildWrittenReport({ testId: test.testId, round: round.round, maxMarks: test.maxMarks, scheme, sheets, expected: round.lwsIds, chapters });
  if (!built.ok) throw new Error(`round ${round.round}: ${built.errors.join("\n")}`);
  return built.payload;
}

async function recordSent(
  db: ReturnType<typeof admin>, test: TestFile, round: PendingRound, counts: { graded: number; unreadable: number }, scheme: Scheme, state: OfflineState,
) {
  const { data: row } = await db.from("tracker_written_tests").select("rounds").eq("org_id", test.orgId).eq("tracker_test_id", test.testId).maybeSingle();
  const now = new Date().toISOString();
  const rounds = ((row?.rounds ?? []) as RoundLog[]).map((r) => (r.round === round.round ? { ...r, sentAt: now, ...counts } : r));
  if (!rounds.some((r) => r.round === round.round)) rounds.push({ round: round.round, sheets: round.lwsIds.length, regrade: round.regrade, sentAt: now, ...counts });
  const { error } = await db.from("tracker_written_tests").update({
    status: test.pending.length ? "pulled" : "sent",
    rounds: rounds.sort((a, b) => a.round - b.round),
    scheme,
    report: { round: round.round, ...counts, grader: `${state.provider ?? "anthropic"} ${state.model}`, spent: state.spent },
    sent_at: now,
    updated_at: now,
  }).eq("org_id", test.orgId).eq("tracker_test_id", test.testId);
  if (error) console.log(`WARN round ${round.round} sent, but the vault row was not updated: ${error.message}`);
}

main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
