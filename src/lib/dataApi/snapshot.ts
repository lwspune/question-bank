/**
 * The nightly snapshot file's rules that need no database: where a file
 * lives, which old files go, what the file holds, and the reply
 * GET /v1/exams/{exam}/snapshot sends. Migration 0345 explains the design
 * (one file per exam, Supabase Storage, the cursor taken before the read).
 *
 * Contract: the partner guide, https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX
 */
import { encodeCursor } from "./cursor";
import type { DataQuestion } from "./payload";

export const SNAPSHOT_BUCKET = "data-snapshots";
/** Files kept per exam: tonight's, and two to fall back on while a partner downloads. */
export const SNAPSHOT_KEEP = 3;
/** The guide: "The link works for 24 hours; ask again for a fresh one." */
export const SNAPSHOT_LINK_SECONDS = 24 * 60 * 60;

/** A data_snapshots row. */
export type SnapshotRecord = {
  id: number;
  exam_id: string;
  built_at: string;
  path: string;
  question_count: number;
  bytes: number;
  sha256: string;
  cursor_xid: string;
  cursor_id: number;
};

/** `<exam id>/<UTC build time>.jsonl.gz`: by id, so renaming an exam moves nothing. */
export function snapshotPath(examId: string, builtAt: Date): string {
  const stamp = builtAt.toISOString().slice(0, 19).replace(/[-:]/g, "");
  return `${examId}/${stamp}Z.jsonl.gz`;
}

/** One exam's files beyond the newest `keep`, newest of them first. */
export function snapshotsToPrune(rows: readonly SnapshotRecord[], keep = SNAPSHOT_KEEP): SnapshotRecord[] {
  const newestFirst = [...rows].sort((a, b) => Date.parse(b.built_at) - Date.parse(a.built_at) || b.id - a.id);
  return newestFirst.slice(keep);
}

/** JSON Lines: one question per line, in id order, each line ended. */
export function snapshotLines(questions: readonly DataQuestion[]): string {
  const sorted = [...questions].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return sorted.map((q) => `${JSON.stringify(q)}\n`).join("");
}

function isoSeconds(at: Date | string): string {
  return `${new Date(at).toISOString().slice(0, 19)}Z`;
}

/** The guide's reply to GET /v1/exams/{exam}/snapshot. */
export function snapshotReply(row: SnapshotRecord, examSlug: string, fileUrl: string, expiresAt: Date) {
  return {
    exam: examSlug,
    built_at: isoSeconds(row.built_at),
    question_count: row.question_count,
    file_url: fileUrl,
    file_expires_at: isoSeconds(expiresAt),
    file_format: "jsonl.gz" as const,
    file_sha256: row.sha256,
    cursor: encodeCursor({ xid: String(row.cursor_xid), id: String(row.cursor_id) }),
  };
}
