/**
 * The nightly snapshot file's rules that need no database: where a file
 * lives, which old files go, what the file holds, and the reply
 * GET /v1/exams/{exam}/snapshot sends. Migration 0345 explains the design
 * (one file per exam, Supabase Storage, the cursor taken before the read).
 *
 * Contract: the partner guide, https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX
 */
import { encodeCursor } from "./cursor";
import type { DataLanguage, SnapshotLang } from "./languages";
import type { DataQuestion, DataTranslation } from "./payload";

export const SNAPSHOT_BUCKET = "data-snapshots";
/** Files kept per exam: tonight's, and two to fall back on while a partner downloads. */
export const SNAPSHOT_KEEP = 3;
/** The guide: "The link works for 24 hours; ask again for a fresh one." */
export const SNAPSHOT_LINK_SECONDS = 24 * 60 * 60;

/** A data_snapshots row. */
export type SnapshotRecord = {
  id: number;
  exam_id: string;
  /** "en" for the English file; a language code for that language's file (migration 0347). */
  lang: string;
  built_at: string;
  path: string;
  question_count: number;
  bytes: number;
  sha256: string;
  cursor_xid: string;
  cursor_id: number;
};

/**
 * `<exam id>/<UTC build time>.jsonl.gz`: by id, so renaming an exam moves
 * nothing. A language's file sits in its own folder, `<exam id>/<lang>/...`.
 */
export function snapshotPath(examId: string, builtAt: Date, lang: SnapshotLang = "en"): string {
  const stamp = builtAt.toISOString().slice(0, 19).replace(/[-:]/g, "");
  return lang === "en" ? `${examId}/${stamp}Z.jsonl.gz` : `${examId}/${lang}/${stamp}Z.jsonl.gz`;
}

/** The name a downloaded file is saved under: `<exam>-<day>.jsonl.gz`, `<exam>-<lang>-<day>.jsonl.gz`. */
export function snapshotFileName(examSlug: string, row: Pick<SnapshotRecord, "lang" | "built_at">): string {
  const day = row.built_at.slice(0, 10);
  return row.lang === "en" ? `${examSlug}-${day}.jsonl.gz` : `${examSlug}-${row.lang}-${day}.jsonl.gz`;
}

/** A language file's line: the question's id and version, then its print in that language. */
export type TranslationLine = { id: string; version: number; lang: DataLanguage } & DataTranslation;

/** null when the question has no translation in that language (it is left out of the file). */
export function translationLine(q: DataQuestion, lang: DataLanguage): TranslationLine | null {
  const t = q.translations[lang];
  if (!t) return null;
  return { id: q.id, version: q.version, lang, text: t.text, context: t.context, solution: t.solution, options: t.options };
}

/** One exam's files beyond the newest `keep`, newest of them first. */
export function snapshotsToPrune(rows: readonly SnapshotRecord[], keep = SNAPSHOT_KEEP): SnapshotRecord[] {
  const newestFirst = [...rows].sort((a, b) => Date.parse(b.built_at) - Date.parse(a.built_at) || b.id - a.id);
  return newestFirst.slice(keep);
}

/** JSON Lines: one question (or translation line) per line, in id order, each line ended. */
export function snapshotLines(questions: readonly { id: string }[]): string {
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
    // A language file names its language; the English reply is as it always was.
    ...(row.lang && row.lang !== "en" ? { lang: row.lang } : {}),
    built_at: isoSeconds(row.built_at),
    question_count: row.question_count,
    file_url: fileUrl,
    file_expires_at: isoSeconds(expiresAt),
    file_format: "jsonl.gz" as const,
    file_sha256: row.sha256,
    cursor: encodeCursor({ xid: String(row.cursor_xid), id: String(row.cursor_id) }),
  };
}
