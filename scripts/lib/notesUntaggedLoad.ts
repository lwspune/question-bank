/**
 * The live read behind notesUntagged.ts: PUBLIC past-year questions in /notes chapters and
 * which of them carry a concept tag. One loader for `notes:untagged`, `ingest:touchpoints`
 * and the daily baseline check, so the three can never count differently.
 *
 * Counts follow the notes count rule: pyq only, PUBLIC (`--with-private` callers add PRIVATE).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { SupabaseClient } from "@supabase/supabase-js";
import { NOTES_CHAPTERS } from "../../src/lib/notes/chapters";
import { readAllPages } from "../../src/lib/supabase/readAllPages";
import { readAllByKeyset } from "../../src/lib/supabase/keyset";
import { countUntagged, notedChapterRoutes, type Baseline, type ChapterCount } from "./notesUntagged";

export const BASELINE_FILE = join(__dirname, "notesUntaggedBaseline.json");

export function readBaseline(): Baseline {
  return JSON.parse(readFileSync(BASELINE_FILE, "utf8")) as Baseline;
}

export function writeBaseline(b: Baseline): void {
  writeFileSync(BASELINE_FILE, JSON.stringify(b, null, 2) + "\n");
}

export async function loadUntaggedCounts(
  db: SupabaseClient,
  opts: { examId?: string; withPrivate?: boolean } = {},
): Promise<Map<string, ChapterCount>> {
  const page = <T>(table: string, cols: string) =>
    readAllPages<T>((from, to) => db.from(table).select(cols).order("id").range(from, to) as unknown as PromiseLike<{ data: T[] | null; error: { message: string } | null }>);
  const [exams, subjects, chapters] = await Promise.all([
    page<{ id: string; name: string }>("exams", "id, name"),
    page<{ id: string; name: string; exam_id: string }>("subjects", "id, name, exam_id"),
    page<{ id: string; name: string; subject_id: string }>("chapters", "id, name, subject_id"),
  ]);
  const routes = notedChapterRoutes({ exams, subjects, chapters }, NOTES_CHAPTERS);

  // Only questions in noted chapters are counted, so only those are read: by chapter id in
  // chunks of 150 (an `.in()` list rides in the URL), 4 chunks at a time, beside the tag read.
  // Reading every PYQ one page after another took ~166 s, past the daily check's limit.
  type Row = { id: string; chapter_id: string };
  const readChunk = (ids: string[]) =>
    readAllByKeyset<Row>(async (last, limit) => {
      let q = db.from("questions").select("id, chapter_id").eq("question_kind", "pyq").in("chapter_id", ids);
      if (!opts.withPrivate) q = q.eq("visibility", "PUBLIC");
      if (opts.examId) q = q.eq("exam_id", opts.examId);
      if (last) q = q.gt("id", last.id);
      const { data, error } = await q.order("id").limit(limit);
      if (error) throw new Error(error.message);
      return (data ?? []) as Row[];
    }, 1000);
  const chapterIds = [...routes.keys()];
  const chunks: string[][] = [];
  for (let i = 0; i < chapterIds.length; i += 150) chunks.push(chapterIds.slice(i, i + 150));
  const readRows = async (): Promise<Row[]> => {
    const out: Row[] = [];
    for (let i = 0; i < chunks.length; i += 4) {
      for (const part of await Promise.all(chunks.slice(i, i + 4).map(readChunk))) out.push(...part);
    }
    return out;
  };

  // Keyset on question_id: a question's later tags past a page edge are skipped, which is
  // harmless because only the SET of tagged question ids is used.
  type Tag = { question_id: string };
  const readTags = () =>
    readAllByKeyset<Tag>(async (last, limit) => {
      let q = db.from("question_concept_tags").select("question_id");
      if (last) q = q.gt("question_id", last.question_id);
      const { data, error } = await q.order("question_id").limit(limit);
      if (error) throw new Error(error.message);
      return (data ?? []) as Tag[];
    }, 1000);

  const [rows, tags] = await Promise.all([readRows(), readTags()]);
  return countUntagged(rows, routes, new Set(tags.map((t) => t.question_id)));
}
