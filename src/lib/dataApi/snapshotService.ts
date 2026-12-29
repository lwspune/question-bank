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
import type { DataLanguage, SnapshotLang } from "./languages";
import { buildDataQuestion } from "./payload";
import { loadSharedQuestions } from "./service";
import {
  SNAPSHOT_BUCKET,
  snapshotLines,
  snapshotPath,
  snapshotsToPrune,
  translationLine,
  type SnapshotRecord,
  type TranslationLine,
} from "./snapshot";

const RECORD_COLUMNS = "id, exam_id, lang, built_at, path, question_count, bytes, sha256, cursor_xid, cursor_id";

/** The feed position a snapshot of this exam starts from (read BEFORE its questions). */
export async function snapshotHead(admin: SupabaseClient, examId: string): Promise<FeedPosition> {
  const { data, error } = await admin.rpc("data_snapshot_head", { p_exam_id: examId });
  if (error) throw new Error(`data_snapshot_head: ${error.message}`);
  const r = data as { xid: string; id: number | string };
  return { xid: String(r.xid), id: String(r.id) };
}

/**
 * The files to build tonight: for every exam an active partner holds today,
 * English, and each language a partner holding it receives and the exam has
 * questions in (migration 0393), with no file built since 00:00 IST. English first within an exam.
 */
export async function dueSnapshots(admin: SupabaseClient, now?: Date): Promise<{ examId: string; lang: SnapshotLang }[]> {
  const { data, error } = await admin.rpc("data_snapshot_due", { p_now: now ? now.toISOString() : null });
  if (error) throw new Error(`data_snapshot_due: ${error.message}`);
  return ((data ?? []) as { exam_id: string; lang: SnapshotLang }[]).map((r) => ({ examId: r.exam_id, lang: r.lang }));
}

/** The newest file of an exam in a language (English by default), or null before its first build. */
export async function latestSnapshot(admin: SupabaseClient, examId: string, lang: SnapshotLang = "en"): Promise<SnapshotRecord | null> {
  const { data, error } = await admin
    .from("data_snapshots")
    .select(RECORD_COLUMNS)
    .eq("exam_id", examId)
    .eq("lang", lang)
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
 * A language's file holds a line per shared question translated into it:
 * the id and version, then the translation (migration 0347).
 */
export async function buildExamSnapshot(
  admin: SupabaseClient,
  examId: string,
  supabaseUrl: string,
  now: Date = new Date(),
  lang: SnapshotLang = "en",
): Promise<SnapshotRecord> {
  const head = await snapshotHead(admin, examId);

  const ids = await readAllPages<{ id: string }>((from, to) =>
    admin.from("data_shared_questions").select("id").eq("exam_id", examId).order("id").range(from, to),
  );
  let lines: { id: string }[];
  if (lang === "en") {
    const rows = await loadSharedQuestions(admin, ids.map((r) => r.id));
    lines = [...rows.values()].filter((q) => q.examId === examId).map((q) => buildDataQuestion(q.row, supabaseUrl));
  } else {
    lines = await translationLines(admin, examId, ids.map((r) => r.id), lang, supabaseUrl);
  }

  const gz = gzipSync(Buffer.from(snapshotLines(lines), "utf8"));
  const path = snapshotPath(examId, now, lang);
  const { error: upErr } = await admin.storage
    .from(SNAPSHOT_BUCKET)
    .upload(path, gz, { contentType: "application/gzip", upsert: false });
  if (upErr) throw new Error(`snapshot upload ${path}: ${upErr.message}`);

  const { data: rec, error: insErr } = await admin
    .from("data_snapshots")
    .insert({
      exam_id: examId,
      lang,
      built_at: now.toISOString(),
      path,
      question_count: lines.length,
      bytes: gz.length,
      sha256: createHash("sha256").update(gz).digest("hex"),
      cursor_xid: head.xid,
      cursor_id: Number(head.id),
    })
    .select(RECORD_COLUMNS)
    .single<SnapshotRecord>();
  if (insErr || !rec) {
    await admin.storage.from(SNAPSHOT_BUCKET).remove([path]);
    throw new Error(`data_snapshots insert: ${insErr?.message ?? "no row"}`);
  }

  await pruneSnapshots(admin, examId, lang);
  return rec;
}

/**
 * The language file's lines: only the shared questions with a translation in
 * it, found from the translations first so a file of a few hundred lines does
 * not read the whole exam.
 */
async function translationLines(
  admin: SupabaseClient,
  examId: string,
  sharedIds: readonly string[],
  lang: DataLanguage,
  supabaseUrl: string,
): Promise<TranslationLine[]> {
  const translated = await readAllPages<{ question_id: string }>((from, to) =>
    admin
      .from("question_translations")
      .select("question_id, questions!inner(exam_id)")
      .eq("lang", lang)
      .eq("questions.exam_id", examId)
      .order("question_id")
      .range(from, to),
  );
  const shared = new Set(sharedIds);
  const ids = translated.map((r) => r.question_id).filter((id) => shared.has(id));
  const rows = await loadSharedQuestions(admin, ids, [lang]);
  return [...rows.values()]
    .filter((q) => q.examId === examId)
    .map((q) => translationLine(buildDataQuestion(q.row, supabaseUrl, [lang]), lang))
    .filter((l): l is TranslationLine => l !== null);
}

async function pruneSnapshots(admin: SupabaseClient, examId: string, lang: SnapshotLang): Promise<void> {
  const { data, error } = await admin
    .from("data_snapshots")
    .select(RECORD_COLUMNS)
    .eq("exam_id", examId)
    .eq("lang", lang)
    .returns<SnapshotRecord[]>();
  if (error) throw new Error(`data_snapshots: ${error.message}`);
  const old = snapshotsToPrune(data ?? []);
  if (old.length === 0) return;
  const { error: rmErr } = await admin.storage.from(SNAPSHOT_BUCKET).remove(old.map((r) => r.path));
  if (rmErr) throw new Error(`snapshot remove: ${rmErr.message}`);
  const { error: delErr } = await admin.from("data_snapshots").delete().in("id", old.map((r) => r.id));
  if (delErr) throw new Error(`data_snapshots delete: ${delErr.message}`);
}
