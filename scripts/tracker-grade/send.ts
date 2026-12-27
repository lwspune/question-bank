/**
 * Send a graded written test's report to the tracker it came from.
 *
 *   npm run tracker-grade:send -- <testId>            # dry run: what would be sent
 *   npm run tracker-grade:send -- <testId> --apply    # draw, upload the pages, post the report
 *
 * Reads grading:offline's files for grading-inbox/tracker/<testId>/ (every
 * handed-in sheet must be graded or "needs a person"; one that needs a person
 * goes as unreadable, and the teacher types its total). Each graded sheet's
 * pages are drawn again WITHOUT the score marks (the tracker prints the final
 * marks there, so a teacher's change shows on the page), uploaded through the
 * tracker's signed upload links, and only then is the report posted. The
 * tracker re-checks all of it and refuses a report with a page missing.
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
import { buildWrittenReport, withoutScores, type SheetInput } from "./core";
import { TRACKER_INBOX, admin, post, type Target, type TestFile } from "./pull";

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

async function main() {
  const testId = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const apply = process.argv.includes("--apply");
  if (!testId) throw new Error("Usage: npm run tracker-grade:send -- <testId> [--apply]");
  const folder = join(TRACKER_INBOX, testId);
  if (!existsSync(join(folder, "test.json"))) throw new Error(`${folder} is not a pulled test (no test.json): run tracker-grade:pull -- --apply`);
  const test = readJson<TestFile>(join(folder, "test.json"));

  const work = join(INBOX, "offline", slug(testId));
  if (!existsSync(join(work, "state.json"))) throw new Error(`Not graded yet: no ${join(work, "state.json")}. Run grading:offline on ${folder}.`);
  const state = readJson<OfflineState>(join(work, "state.json"));
  // The test folder is a single class sitting at the folder's top, named after the folder.
  const cls = state.classes[testId];
  const classDir = join(work, slug(testId));
  if (!cls || cls.scheme !== "approved") throw new Error(`The scheme is not approved yet (${cls?.scheme ?? "none"}): read ${join(classDir, "scheme.md")}.`);
  const scheme = readJson<Scheme>(join(classDir, "scheme.json"));

  const sheets: SheetInput[] = [];
  for (const id of test.expected) {
    const st = cls.students[id];
    const dir = join(classDir, "students", slug(id));
    if (st?.status === "graded") {
      const pageCount = readJson<unknown[]>(join(dir, "pages", "pages.json")).length;
      sheets.push({ lwsId: id, status: "graded", gradeFile: readJson(join(dir, "grade.json")), answer: readJson(join(dir, "answer.json")), pageCount });
    } else if (st?.status === "failed") {
      sheets.push({ lwsId: id, status: "failed" });
    }
  }
  const built = buildWrittenReport({ testId, maxMarks: test.maxMarks, scheme, sheets, expected: test.expected });
  if (!built.ok) throw new Error(built.errors.join("\n"));
  const report = built.payload;
  const graded = report.sheets.filter((s) => s.status === "graded");
  const unreadable = report.sheets.length - graded.length;

  console.log(`${test.name} (${testId}), round ${test.round}: ${graded.length} graded, ${unreadable} for the teacher to mark, ${test.absent.length} absent.`);
  for (const s of graded) console.log(`  ${s.lwsId}: ${cls.students[s.lwsId].total}/${test.maxMarks}, ${s.markedPages} page(s)`);
  console.log(`Grader: ${state.provider ?? "anthropic"} ${state.model}; spent on this test: $${state.spent.toFixed(2)}.`);
  if (!apply) { console.log("\n[dry run] pass --apply to upload the pages and send the report."); return; }

  const db = admin();
  const { data: target, error } = await db.from("tracker_sync_targets").select("org_id, tracker_url, shared_secret").eq("org_id", test.orgId).maybeSingle();
  if (error || !target) throw new Error(`no tracker for org ${test.orgId}: ${error?.message ?? "missing"}`);

  const drawn = new Map<string, string[]>();
  for (const s of graded) drawn.set(s.lwsId, drawWithoutScores(join(classDir, "students", slug(s.lwsId))));
  const pages = Object.fromEntries(graded.map((s) => [s.lwsId, s.markedPages]));
  if (graded.length) {
    const links = (await post(target as Target, { kind: "wt-upload-urls", testId, pages })) as { ok?: boolean; error?: string; uploads?: Record<string, { page: number; signedUrl: string }[]> };
    if (!links.ok || !links.uploads) throw new Error(`tracker gave no upload links: ${links.error}`);
    for (const s of graded) {
      const files = drawn.get(s.lwsId)!;
      for (const u of links.uploads[s.lwsId] ?? []) await uploadPage(u.signedUrl, files[u.page - 1]);
      console.log(`  ${s.lwsId}: ${files.length} page(s) uploaded`);
    }
  }

  const r = (await post(target as Target, report)) as { ok?: boolean; error?: string; errors?: string[] };
  if (!r.ok) throw new Error(`tracker refused the report: ${r.error}\n${(r.errors ?? []).slice(0, 20).join("\n")}`);
  const { error: upErr } = await db.from("tracker_written_tests").update({
    status: "sent",
    report: { graded: graded.length, unreadable, grader: `${state.provider ?? "anthropic"} ${state.model}`, spent: state.spent },
    sent_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }).eq("org_id", test.orgId).eq("tracker_test_id", testId);
  if (upErr) console.log(`WARN sent, but the vault row was not updated: ${upErr.message}`);
  console.log("Sent. The teacher reviews it in the tracker; run tracker-grade:feedback after they approve.");
}

main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
