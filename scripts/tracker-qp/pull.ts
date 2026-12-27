/**
 * Pull the question papers institutes attached in their nda-tracker.
 *
 *   npm run tracker-qp:pull                     # dry run: what is waiting, what would happen
 *   npm run tracker-qp:pull -- --apply          # copy, record, acknowledge, fill the inbox
 *   npm run tracker-qp:pull -- --id=<examId>    # re-fill one inbox folder from the vault copy
 *
 * Per waiting paper (--apply): every file is copied into the private bucket
 * `tracker-papers` (kept for reference, decision 4), one tracker_paper_sources
 * row is written (with the tracker's answer key, which stays OUT of the inbox),
 * tracker-qp-inbox/<examId>/ gets brief.md + scans/, and only then is the tracker
 * told `qp-pulled`. A lost acknowledgement is repaired on the next run.
 *
 * Runbook: scripts/tracker-qp/README.md. Contract: nda-tracker CROSS_APP_SYNC.md §3.
 */
import { config } from "dotenv";
config({ path: ".env.local", override: true });
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { EXAM_REGISTRY } from "../../src/lib/exam/examContext";
import {
  TRACKER_PAPERS_BUCKET,
  briefMarkdown,
  parseQueueResponse,
  planPull,
  trackerImportUrl,
  vaultPaperPath,
  type QueuedPaper,
} from "../../src/lib/sync/trackerPaper";

export const INBOX = join(process.cwd(), "tracker-qp-inbox");
const MAX_FILE_BYTES = 20 * 1024 * 1024;

type Target = { org_id: string; tracker_url: string; shared_secret: string };
type StoredFile = { path: string; name: string; type: string; size: number };

async function post(target: Target, body: Record<string, unknown>): Promise<unknown> {
  const r = await fetch(trackerImportUrl(target.tracker_url), {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${target.shared_secret}` },
    body: JSON.stringify(body),
  });
  const text = await r.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`tracker answered ${r.status} without JSON (is the qp-queue kind deployed?): ${text.slice(0, 120)}`);
  }
}

async function bankExamIds(admin: SupabaseClient): Promise<Map<string, { id: string; name: string }>> {
  const names = EXAM_REGISTRY.map((e) => e.examName);
  const { data, error } = await admin.from("exams").select("id, name").in("name", names);
  if (error) throw new Error(`exams read failed: ${error.message}`);
  const idByName = new Map((data ?? []).map((e) => [e.name as string, e.id as string]));
  const out = new Map<string, { id: string; name: string }>();
  for (const e of EXAM_REGISTRY) {
    const id = idByName.get(e.examName);
    if (id) out.set(e.slug, { id, name: e.displayName });
  }
  return out;
}

function writeInbox(paper: QueuedPaper, bankExamName: string, files: { name: string; bytes: Buffer }[]) {
  const dir = join(INBOX, paper.examId);
  // scans/, so `pages.py prepare <dir>` (scripts/grading) can turn them into upright
  // page images in pages/ as it does for answer sheets.
  mkdirSync(join(dir, "scans"), { recursive: true });
  const local: string[] = [];
  files.forEach((f) => {
    const rel = `scans/${f.name}`;
    writeFileSync(join(dir, rel), f.bytes);
    local.push(rel);
  });
  writeFileSync(join(dir, "brief.md"), briefMarkdown({ paper, bankExamName, localFiles: local }));
  return dir;
}

async function pullOne(admin: SupabaseClient, target: Target, paper: QueuedPaper, bankExam: { id: string; name: string }) {
  const stored: StoredFile[] = [];
  const inboxFiles: { name: string; bytes: Buffer }[] = [];
  for (let i = 0; i < paper.files.length; i++) {
    const f = paper.files[i];
    const res = await fetch(f.url!);
    if (!res.ok) throw new Error(`download of ${f.name} failed: ${res.status} (links last 10 minutes; re-run)`);
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length === 0 || bytes.length > MAX_FILE_BYTES) throw new Error(`${f.name} is ${bytes.length} bytes`);
    const path = vaultPaperPath(target.org_id, paper.examId, i, f.type);
    const { error } = await admin.storage.from(TRACKER_PAPERS_BUCKET).upload(path, bytes, { contentType: f.type, upsert: true });
    if (error) throw new Error(`storing ${f.name} failed: ${error.message}`);
    stored.push({ path, name: f.name, type: f.type, size: bytes.length });
    inboxFiles.push({ name: path.split("/").pop()!, bytes });
  }

  const { error: insErr } = await admin.from("tracker_paper_sources").insert({
    org_id: target.org_id,
    tracker_exam_id: paper.examId,
    exam_name: paper.name,
    exam_date: paper.date && /^\d{4}-\d{2}-\d{2}$/.test(paper.date) ? paper.date : null,
    tracker_subject: paper.subject,
    bank_exam_id: bankExam.id,
    question_count: paper.questionCount,
    marking: paper.marking ?? null,
    answer_key: paper.answerKey,
    files: stored,
    uploaded_by: paper.uploadedBy ?? null,
  });
  if (insErr) throw new Error(`recording ${paper.examId} failed: ${insErr.message}`);

  const dir = writeInbox(paper, bankExam.name, inboxFiles);
  console.log(`    stored ${stored.length} file(s), inbox ${dir}`);
}

async function ack(target: Target, examId: string) {
  const r = (await post(target, { kind: "qp-pulled", examId })) as { ok?: boolean; error?: string };
  if (r.ok) console.log(`    tracker told: pulled`);
  else console.log(`    WARN tracker did not take the acknowledgement (${r.error}); the next run repeats it`);
}

async function refill(admin: SupabaseClient, examId: string) {
  const { data: row, error } = await admin
    .from("tracker_paper_sources")
    .select("tracker_exam_id, exam_name, exam_date, tracker_subject, question_count, marking, files, uploaded_by, pulled_at, bank_exam_id")
    .eq("tracker_exam_id", examId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!row) throw new Error(`no stored paper for tracker exam ${examId}`);
  const exams = await bankExamIds(admin);
  const bank = [...exams.entries()].find(([, v]) => v.id === row.bank_exam_id);
  const files: { name: string; bytes: Buffer }[] = [];
  for (const f of row.files as StoredFile[]) {
    const { data, error: dErr } = await admin.storage.from(TRACKER_PAPERS_BUCKET).download(f.path);
    if (dErr || !data) throw new Error(`download ${f.path} failed: ${dErr?.message}`);
    files.push({ name: f.path.split("/").pop()!, bytes: Buffer.from(await data.arrayBuffer()) });
  }
  const paper: QueuedPaper = {
    examId: row.tracker_exam_id, name: row.exam_name, date: row.exam_date, subject: row.tracker_subject,
    marking: row.marking, bankExam: bank?.[0] ?? "unknown", questionCount: row.question_count,
    answerKey: {}, files: [], uploadedBy: row.uploaded_by, uploadedAt: row.pulled_at,
  };
  console.log(`inbox ${writeInbox(paper, bank?.[1].name ?? "unknown", files)}`);
}

async function main() {
  const apply = process.argv.includes("--apply");
  const only = process.argv.find((a) => a.startsWith("--id="))?.slice(5);
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  if (only) { await refill(admin, only); return; }

  const { data: targets, error } = await admin.from("tracker_sync_targets").select("org_id, tracker_url, shared_secret");
  if (error) throw new Error(`tracker targets read failed: ${error.message}`);
  if (!targets?.length) { console.log("No institute has a tracker configured."); return; }
  const exams = await bankExamIds(admin);

  for (const target of targets as Target[]) {
    console.log(`\n${target.tracker_url} (org ${target.org_id})`);
    const queue = parseQueueResponse(await post(target, { kind: "qp-queue" }));
    const { data: have, error: hErr } = await admin
      .from("tracker_paper_sources").select("tracker_exam_id").eq("org_id", target.org_id);
    if (hErr) throw new Error(`stored papers read failed: ${hErr.message}`);
    const plan = planPull(queue.papers, {
      stored: new Set((have ?? []).map((h) => h.tracker_exam_id as string)),
      bankExamSlugs: new Set(exams.keys()),
    });

    console.log(`  waiting: ${queue.papers.length} · to pull: ${plan.pull.length} · re-acknowledge: ${plan.ack.length} · skipped: ${plan.skip.length + queue.skipped.length}`);
    for (const s of [...queue.skipped, ...plan.skip]) console.log(`  SKIP ${s.examId}: ${s.reason}`);
    for (const p of plan.pull) {
      console.log(`  PULL ${p.examId}  "${p.name}"  ${p.questionCount} q  ${p.bankExam}  ${p.files.length} file(s)`);
      if (!apply) continue;
      try {
        await pullOne(admin, target, p, exams.get(p.bankExam)!);
        await ack(target, p.examId);
      } catch (e) {
        console.log(`    FAILED: ${(e as Error).message}`);
      }
    }
    for (const p of plan.ack) {
      console.log(`  ACK  ${p.examId}  (already stored here)`);
      if (apply) await ack(target, p.examId);
    }
  }
  if (!apply) console.log("\n[dry run] pass --apply to copy, record and acknowledge.");
}

main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
