/**
 * Builds and finds the nightly snapshot files (migration 0345), over the
 * service-role client. One exam per call: the biggest measured 17 s from a
 * laptop (SSC CGL, 14,126 questions, 2026-12-11), inside the server
 * function's 60 s, so the nightly route builds one exam a request.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { readAllPages } from "@/lib/supabase/readAllPages";
import type { FeedPosition } from "./cursor";
import { buildDataQuestion } from "./payload";
import { loadSharedQuestions } from "./service";
import { SNAPSHOT_BUCKET, snapshotLines, snapshotPath, snapshotsToPrune, type SnapshotRecord } from "./snapshot";

/** The feed position a snapshot of this exam starts from (read BEFORE its questions). */
export async function snapshotHead(admin: SupabaseClient, examId: string): Promise<FeedPosition> {
  const { data, error } = await admin.rpc("data_snapshot_head", { p_exam_id: examId });
  if (error) throw new Error(`data_snapshot_head: ${error.message}`);
  const r = data as { xid: string; id: number | string };
  return { xid: String(r.xid), id: String(r.id) };
}

/** The exams an active partner holds today with no file built since 00:00 IST. */
export async function dueSnapshotExams(admin: SupabaseClient, now?: Date): Promise<string[]> {
  const { data, error } = await admin.rpc("data_snapshot_due", { p_now: now ? now.toISOString() : null });
  if (error) throw new Error(`data_snapshot_due: ${error.message}`);
  return ((data ?? []) as unknown[]).map((v) => (typeof v === "string" ? v : (v as { data_snapshot_due: string }).data_snapshot_due));
}

/** The newest file of an exam, or null before its first build. */
export async function latestSnapshot(admin: SupabaseClient, examId: string): Promise<SnapshotRecord | null> {
  const { data, error } = await admin
    .from("data_snapshots")
    .select("id, exam_id, built_at, path, question_count, bytes, sha256, cursor_xid, cursor_id")
    .eq("exam_id", examId)
    .order("built_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(1)
    .returns<SnapshotRecord[]>();
  if (error) throw new Error(`data_snapshots: ${error.message}`);
  return data?.[0] ?? null;
}

/**
 * Builds one exam's file: the feed position first, then every shared
 * question, gzip, upload, record, and the oldest files beyond the kept
 * three removed (files before rows, so a row never names a missing file).
 */
export async function buildExamSnapshot(
  admin: SupabaseClient,
  examId: string,
  supabaseUrl: string,
  now: Date = new Date(),
): Promise<SnapshotRecord> {
  const head = await snapshotHead(admin, examId);

  const ids = await readAllPages<{ id: string }>((from, to) =>
    admin.from("data_shared_questions").select("id").eq("exam_id", examId).order("id").range(from, to),
  );
  const rows = await loadSharedQuestions(admin, ids.map((r) => r.id));
  const questions = [...rows.values()].filter((q) => q.examId === examId).map((q) => buildDataQuestion(q.row, supabaseUrl));

  const gz = gzipSync(Buffer.from(snapshotLines(questions), "utf8"));
  const path = snapshotPath(examId, now);
  const { error: upErr } = await admin.storage
    .from(SNAPSHOT_BUCKET)
    .upload(path, gz, { contentType: "application/gzip", upsert: false });
  if (upErr) throw new Error(`snapshot upload ${path}: ${upErr.message}`);

  const { data: rec, error: insErr } = await admin
    .from("data_snapshots")
    .insert({
      exam_id: examId,
      built_at: now.toISOString(),
      path,
      question_count: questions.length,
      bytes: gz.length,
      sha256: createHash("sha256").update(gz).digest("hex"),
      cursor_xid: head.xid,
      cursor_id: Number(head.id),
    })
    .select("id, exam_id, built_at, path, question_count, bytes, sha256, cursor_xid, cursor_id")
    .single<SnapshotRecord>();
  if (insErr || !rec) {
    await admin.storage.from(SNAPSHOT_BUCKET).remove([path]);
    throw new Error(`data_snapshots insert: ${insErr?.message ?? "no row"}`);
  }

  await pruneSnapshots(admin, examId);
  return rec;
}

async function pruneSnapshots(admin: SupabaseClient, examId: string): Promise<void> {
  const { data, error } = await admin
    .from("data_snapshots")
    .select("id, exam_id, built_at, path, question_count, bytes, sha256, cursor_xid, cursor_id")
    .eq("exam_id", examId)
    .returns<SnapshotRecord[]>();
  if (error) throw new Error(`data_snapshots: ${error.message}`);
  const old = snapshotsToPrune(data ?? []);
  if (old.length === 0) return;
  const { error: rmErr } = await admin.storage.from(SNAPSHOT_BUCKET).remove(old.map((r) => r.path));
  if (rmErr) throw new Error(`snapshot remove: ${rmErr.message}`);
  const { error: delErr } = await admin.from("data_snapshots").delete().in("id", old.map((r) => r.id));
  if (delErr) throw new Error(`data_snapshots delete: ${delErr.message}`);
}
