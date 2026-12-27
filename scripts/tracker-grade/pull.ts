/**
 * Pull the written tests institutes uploaded in their nda-tracker for grading.
 *
 *   npm run tracker-grade:pull              # dry run: what is waiting
 *   npm run tracker-grade:pull -- --apply   # lay each test out, record it, acknowledge
 *
 * Per waiting test (--apply): grading-inbox/tracker/<testId>/ becomes a
 * grading:offline folder (paper.pdf at its top, one folder per LWS ID with that
 * student's pages, test.json for tracker-grade:send), one tracker_written_tests
 * row is written, and only then is the tracker told `wt-pulled`. The command to
 * grade it is printed: grading:offline is the one grader (decision 1).
 *
 * A test the teacher SENT BACK comes again with status `returned`: its folder
 * and grading:offline's work folder are cleared so it is graded afresh, scheme
 * included, and the teacher's reason is printed.
 *
 * Runbook: scripts/tracker-grade/README.md. Contract: nda-tracker CROSS_APP_SYNC.md section 4.
 */
import { config } from "dotenv";
config({ path: ".env.local", override: true });
import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join, resolve } from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { trackerImportUrl } from "../../src/lib/sync/trackerPaper";
import { INBOX } from "../grading/inbox";
import { slug } from "../grading/offline/folder";
import { gradeCommand, parseWtQueue, type QueuedTest } from "./core";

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
export type TestFile = { testId: string; orgId: string; name: string; maxMarks: number; expected: string[]; absent: string[]; round: number };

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

async function layOut(target: Target, t: QueuedTest, round: number): Promise<string> {
  const dir = join(TRACKER_INBOX, t.testId);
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

  for (const s of t.sheets) {
    const sd = join(dir, s.lwsId);
    mkdirSync(sd, { recursive: true });
    for (const [i, f] of s.files.entries()) {
      const ext = extOf(f.type, f.name);
      if (ext === "docx") throw new Error(`${s.lwsId}: an answer sheet cannot be a Word file`);
      writeFileSync(join(sd, `${String(i + 1).padStart(2, "0")}.${ext}`), await download(f.url, f.name));
    }
  }
  const testFile: TestFile = {
    testId: t.testId, orgId: target.org_id, name: t.name, maxMarks: t.maxMarks,
    expected: t.sheets.map((s) => s.lwsId), absent: t.absent, round,
  };
  writeFileSync(join(dir, "test.json"), JSON.stringify(testFile, null, 2) + "\n");
  return dir;
}

async function record(db: SupabaseClient, target: Target, t: QueuedTest, round: number) {
  const { error } = await db.from("tracker_written_tests").upsert(
    {
      org_id: target.org_id,
      tracker_test_id: t.testId,
      name: t.name,
      test_date: /^\d{4}-\d{2}-\d{2}$/.test(t.date) ? t.date : null,
      subject: t.subject,
      batch: t.batch,
      max_marks: t.maxMarks,
      sheet_count: t.sheets.length,
      absent_count: t.absent.length,
      uploaded_by: t.createdBy,
      status: "pulled",
      round,
      sent_back_reason: t.sentBackReason,
      report: null,
      pulled_at: new Date().toISOString(),
      sent_at: null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "org_id,tracker_test_id" },
  );
  if (error) throw new Error(`recording ${t.testId} failed: ${error.message}`);
}

async function main() {
  const apply = process.argv.includes("--apply");
  const db = admin();
  const { data: targets, error } = await db.from("tracker_sync_targets").select("org_id, tracker_url, shared_secret");
  if (error) throw new Error(`tracker targets read failed: ${error.message}`);
  if (!targets?.length) { console.log("No institute has a tracker configured."); return; }

  for (const target of targets as Target[]) {
    console.log(`\n${target.tracker_url} (org ${target.org_id})`);
    const queue = parseWtQueue(await post(target, { kind: "wt-queue" }));
    console.log(`  waiting: ${queue.tests.length} · skipped: ${queue.skipped.length}`);
    for (const s of queue.skipped) console.log(`  SKIP ${s.testId}: ${s.reason}`);
    if (!queue.tests.length) continue;

    const { data: have, error: hErr } = await db
      .from("tracker_written_tests").select("tracker_test_id, status, round")
      .eq("org_id", target.org_id).in("tracker_test_id", queue.tests.map((t) => t.testId));
    if (hErr) throw new Error(`stored tests read failed: ${hErr.message}`);
    const known = new Map((have ?? []).map((h) => [h.tracker_test_id as string, h as { status: string; round: number }]));

    for (const t of queue.tests) {
      const row = known.get(t.testId);
      const folder = join(TRACKER_INBOX, t.testId);
      // A pull whose acknowledgement was lost: the folder is here, only the ack is missing.
      const reAck = t.status === "waiting" && row?.status === "pulled" && existsSync(join(folder, "test.json"));
      const round = t.status === "returned" ? (row?.round ?? 0) + 1 : (row?.round ?? 1);
      console.log(`  ${reAck ? "ACK " : "PULL"} ${t.testId}  "${t.name}"  ${t.subject} · ${t.batch}  out of ${t.maxMarks}  ${t.sheets.length} sheet(s), ${t.absent.length} absent${t.status === "returned" ? `  SENT BACK (round ${round}): ${t.sentBackReason}` : ""}`);
      if (!apply) continue;
      try {
        if (!reAck) {
          const dir = await layOut(target, t, round);
          await record(db, target, t, round);
          console.log(`    laid out in ${dir}`);
        }
        const r = (await post(target, { kind: "wt-pulled", testId: t.testId })) as { ok?: boolean; error?: string };
        console.log(r.ok ? "    tracker told: pulled" : `    WARN tracker did not take the acknowledgement (${r.error}); the next run repeats it`);
        console.log(`    grade: ${gradeCommand(folder, t.maxMarks)} --dry   (then without --dry; the first real run needs the owner's OK)`);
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
