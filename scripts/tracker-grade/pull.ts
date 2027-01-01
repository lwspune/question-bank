/**
 * Pull the written tests institutes uploaded in their nda-tracker for grading.
 *
 *   npm run tracker-grade:pull              # dry run: what is waiting
 *   npm run tracker-grade:pull -- --apply   # lay each test out, record it, acknowledge
 *   … --test=<testId>                       # that test only; the others stay waiting
 *
 * The tracker sends a test's sheets in ROUNDS (graded in parts, 2026-12-28):
 * one queue entry per round. Per round (--apply): the first round makes
 * grading-inbox/tracker/<testId>/ a grading:offline folder (paper.pdf at its
 * top, one folder per LWS ID with that student's pages, test.json for
 * tracker-grade:send); a later round adds its students' folders beside the
 * others, so grading:offline grades just them against the approved scheme. The
 * tracker_written_tests row is written, and only then is the tracker told
 * `wt-pulled`. The command to grade it is printed: grading:offline is the one
 * grader (decision 1).
 *
 * A late round whose folder was cleared (tracker-grade:feedback clears it after
 * a publish) is laid out afresh with the scheme stored at the first send put
 * back as scheme.json, and the command approves it as it is.
 *
 * A round the teacher SENT BACK comes with status `returned`: its folder and
 * grading:offline's work folder are cleared so it is graded afresh, scheme
 * included, and the teacher's reason is printed.
 *
 * Runbook: scripts/tracker-grade/README.md. Contract: nda-tracker CROSS_APP_SYNC.md section 4.
 */
import { config } from "dotenv";
config({ path: ".env.local", override: true });
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join, resolve } from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { trackerImportUrl } from "../../src/lib/sync/trackerPaper";
import { INBOX } from "../grading/inbox";
import { slug } from "../grading/offline/folder";
import type { Scheme } from "../grading/offline/scheme";
import { gradeCommand, mergeTestFile, parseWtQueue, planPull, sameSchemeShape, type PullPlan, type QueuedTest, type TestFile } from "./core";

export const TRACKER_INBOX = join(INBOX, "tracker");
const MAX_FILE_BYTES = 20 * 1024 * 1024;
const EXT: Record<string, string> = {
  "application/pdf": "pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export type Target = { org_id: string; tracker_url: string; shared_secret: string };
export type { TestFile };

/** The test's grading:offline class folder (the test folder is one class, named after it). */
export const classDirOf = (testId: string) => join(INBOX, "offline", slug(testId), slug(testId));

export function readTestFile(testId: string): TestFile | null {
  const path = join(TRACKER_INBOX, testId, "test.json");
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as TestFile) : null;
}

export async function post(target: Target, body: Record<string, unknown>): Promise<unknown> {
  const r = await fetch(trackerImportUrl(target.tracker_url), {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${target.shared_secret}` },
    body: JSON.stringify(body),
  });
  const text = await r.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`tracker answered ${r.status} without JSON (is the ${String(body.kind)} kind deployed?): ${text.slice(0, 120)}`);
  }
}

export function admin(): SupabaseClient {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
}

async function download(url: string, name: string): Promise<Buffer> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download of ${name} failed: ${res.status} (links last 10 minutes; re-run)`);
  const bytes = Buffer.from(await res.arrayBuffer());
  if (bytes.length === 0 || bytes.length > MAX_FILE_BYTES) throw new Error(`${name} is ${bytes.length} bytes`);
  return bytes;
}

function extOf(type: string, name: string): string {
  const ext = EXT[type];
  if (!ext) throw new Error(`${name}: type ${type} is not one this lane reads`);
  return ext;
}

/** The paper as ONE PDF at the folder's top: one PDF is copied, anything else joined (a Word file through Word). */
function buildPaper(dir: string, sources: string[]) {
  const out = join(dir, "paper.pdf");
  if (sources.length === 1 && sources[0].endsWith(".pdf")) {
    copyFileSync(sources[0], out);
    return;
  }
  const inputs = sources.map((src) => {
    if (!src.endsWith(".docx")) return src;
    const pdf = src.replace(/\.docx$/, ".pdf");
    const r = spawnSync("powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", join("scripts", "tracker-grade", "docx2pdf.ps1"), resolve(src), resolve(pdf)], { encoding: "utf8" });
    if (r.status !== 0 || !existsSync(pdf)) throw new Error(`Word could not turn ${src} into a PDF: ${(r.stderr || "").trim().slice(0, 200)}`);
    return pdf;
  });
  const r = spawnSync("python", ["-E", "-P", join("scripts", "tracker-grade", "paper.py"), out, ...inputs], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`joining the paper failed: ${(r.stderr || "").trim().slice(0, 200)}`);
}

async function writeSheets(dir: string, t: QueuedTest) {
  for (const sh of t.sheets) {
    const sd = join(dir, sh.lwsId);
    mkdirSync(sd, { recursive: true });
    for (const [i, f] of sh.files.entries()) {
      const ext = extOf(f.type, f.name);
      if (ext === "docx") throw new Error(`${sh.lwsId}: an answer sheet cannot be a Word file`);
      writeFileSync(join(sd, `${String(i + 1).padStart(2, "0")}.${ext}`), await download(f.url, f.name));
    }
  }
}

/** Lays one round out per its plan and writes test.json. → the test folder. */
async function layOut(target: Target, t: QueuedTest, plan: PullPlan, local: TestFile | null, stored: Scheme | null): Promise<string> {
  const dir = join(TRACKER_INBOX, t.testId);
  if (plan.kind === "add") {
    // A later round: only its students' folders are new. Checked against the
    // scheme the others were graded with before anything is spent on it.
    const ours = join(classDirOf(t.testId), "scheme.json");
    if (t.scheme && existsSync(ours) && !sameSchemeShape(t.scheme, JSON.parse(readFileSync(ours, "utf8")) as Scheme)) {
      throw new Error(`the local scheme.json does not match the scheme the tracker holds for ${t.testId}`);
    }
    await writeSheets(dir, t);
  } else {
    rmSync(dir, { recursive: true, force: true });
    rmSync(join(INBOX, "offline", slug(t.testId)), { recursive: true, force: true });
    // The paper's own files sit OUTSIDE the test folder: a second PDF at its top
    // would leave grading:offline unable to tell which is the paper.
    const src = join(TRACKER_INBOX, "_paper", t.testId);
    rmSync(src, { recursive: true, force: true });
    mkdirSync(src, { recursive: true });
    mkdirSync(dir, { recursive: true });
    const sources: string[] = [];
    for (const [i, f] of t.paper.entries()) {
      const path = join(src, `${String(i + 1).padStart(2, "0")}.${extOf(f.type, f.name)}`);
      writeFileSync(path, await download(f.url, f.name));
      sources.push(path);
    }
    buildPaper(dir, sources);
    rmSync(src, { recursive: true, force: true });
    await writeSheets(dir, t);
    if (plan.kind === "fresh" && plan.restoreScheme) {
      if (!stored) throw new Error(`round ${t.round} of ${t.testId} needs the scheme the test was graded with, and none is stored (tracker_written_tests.scheme)`);
      if (t.scheme && !sameSchemeShape(t.scheme, stored)) throw new Error(`the stored scheme does not match the scheme the tracker holds for ${t.testId}`);
      mkdirSync(classDirOf(t.testId), { recursive: true });
      writeFileSync(join(classDirOf(t.testId), "scheme.json"), JSON.stringify(stored, null, 2) + "\n");
    }
  }
  writeFileSync(join(dir, "test.json"), JSON.stringify(mergeTestFile(local, t, target.org_id, plan), null, 2) + "\n");
  return dir;
}

type RoundLog = { round: number; sheets: number; regrade: boolean; pulledAt: string; sentAt?: string; graded?: number; unreadable?: number };
type StoredRow = { tracker_test_id: string; status: string; round: number; rounds: RoundLog[] | null; scheme: Scheme | null; sent_back_reason: string | null };

async function record(db: SupabaseClient, target: Target, t: QueuedTest, file: TestFile, row: StoredRow | undefined): Promise<StoredRow> {
  const now = new Date().toISOString();
  const log: RoundLog[] = [...(row?.rounds ?? []).filter((r) => r.round !== t.round), { round: t.round, sheets: t.sheets.length, regrade: t.status === "returned", pulledAt: now }]
    .sort((a, b) => a.round - b.round);
  const { error } = await db.from("tracker_written_tests").upsert(
    {
      org_id: target.org_id,
      tracker_test_id: t.testId,
      name: t.name,
      test_date: /^\d{4}-\d{2}-\d{2}$/.test(t.date) ? t.date : null,
      subject: t.subject,
      batch: t.batch,
      max_marks: t.maxMarks,
      sheet_count: Math.max(1, file.laidOut.length),
      absent_count: t.absent.length,
      uploaded_by: t.createdBy,
      status: "pulled",
      round: t.round,
      rounds: log,
      sent_back_reason: t.status === "returned" ? t.sentBackReason : (row?.sent_back_reason ?? null),
      pulled_at: now,
      updated_at: now,
    },
    { onConflict: "org_id,tracker_test_id" },
  );
  if (error) throw new Error(`recording ${t.testId} failed: ${error.message}`);
  return { tracker_test_id: t.testId, status: "pulled", round: t.round, rounds: log, scheme: row?.scheme ?? null, sent_back_reason: row?.sent_back_reason ?? null };
}

async function main() {
  const apply = process.argv.includes("--apply");
  const only = process.argv.find((a) => a.startsWith("--test="))?.slice("--test=".length);
  const db = admin();
  const { data: targets, error } = await db.from("tracker_sync_targets").select("org_id, tracker_url, shared_secret");
  if (error) throw new Error(`tracker targets read failed: ${error.message}`);
  if (!targets?.length) { console.log("No institute has a tracker configured."); return; }

  for (const target of targets as Target[]) {
    console.log(`\n${target.tracker_url} (org ${target.org_id})`);
    const queue = parseWtQueue(await post(target, { kind: "wt-queue" }));
    console.log(`  rounds waiting: ${queue.tests.length} · skipped: ${queue.skipped.length}`);
    for (const s of queue.skipped) console.log(`  SKIP ${s.testId}${s.round ? ` round ${s.round}` : ""}: ${s.reason}`);
    if (only) queue.tests = queue.tests.filter((t) => t.testId === only);
    if (!queue.tests.length) continue;

    const { data: have, error: hErr } = await db
      .from("tracker_written_tests").select("tracker_test_id, status, round, rounds, scheme, sent_back_reason")
      .eq("org_id", target.org_id).in("tracker_test_id", [...new Set(queue.tests.map((t) => t.testId))]);
    if (hErr) throw new Error(`stored tests read failed: ${hErr.message}`);
    const known = new Map((have ?? []).map((h) => [h.tracker_test_id as string, h as StoredRow]));

    // Oldest round first, so a test's round 2 is laid out before its round 3.
    for (const t of [...queue.tests].sort((a, b) => a.testId.localeCompare(b.testId) || a.round - b.round)) {
      const folder = join(TRACKER_INBOX, t.testId);
      const local = readTestFile(t.testId);
      const plan = planPull(t, local);
      const what = plan.kind === "reack" ? "ACK " : plan.kind === "add" ? "ADD " : plan.kind === "refuse" ? "STOP" : "PULL";
      const restored = plan.kind === "fresh" && plan.restoreScheme;
      console.log(`  ${what} ${t.testId} round ${t.round}  "${t.name}"  ${t.subject} · ${t.batch}  out of ${t.maxMarks}  ${t.sheets.length} sheet(s), ${t.absent.length} absent`
        + (t.status === "returned" ? `  SENT BACK: ${t.sentBackReason}` : "")
        + (plan.kind === "add" ? "  (added to the folder; graded against its approved scheme)" : "")
        + (restored ? "  (late round: the stored scheme goes back in)" : ""));
      if (plan.kind === "refuse") { console.log(`    ${plan.reason}: look before going on`); continue; }
      if (!apply) continue;
      try {
        const row = known.get(t.testId);
        if (plan.kind !== "reack") {
          const dir = await layOut(target, t, plan, local, row?.scheme ?? null);
          known.set(t.testId, await record(db, target, t, readTestFile(t.testId)!, row));
          console.log(`    laid out in ${dir}`);
        } else if (!(row?.rounds ?? []).some((r) => r.round === t.round)) {
          // Laid out last time, but the run stopped before the row was written.
          known.set(t.testId, await record(db, target, t, local!, row));
        }
        const r = (await post(target, { kind: "wt-pulled", testId: t.testId, round: t.round })) as { ok?: boolean; error?: string };
        console.log(r.ok ? "    tracker told: pulled" : `    WARN tracker did not take the acknowledgement (${r.error}); the next run repeats it`);
        console.log(`    grade: ${gradeCommand(folder, t.maxMarks, { restored })} --dry   (then without --dry; the first real run needs the owner's OK)`);
        console.log(`    chapters: add --exam="<bank exam name>" --subject="<bank subject>" (the tracker calls it "${t.subject}") once, so every report has chapter-wise strength`);
      } catch (e) {
        console.log(`    FAILED: ${(e as Error).message}`);
      }
    }
  }
  if (!apply) console.log("\n[dry run] pass --apply to lay out, record and acknowledge.");
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("tracker-grade/pull.ts")) {
  main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
}
