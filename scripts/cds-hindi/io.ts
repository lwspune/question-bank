/**
 * IO for the CDS Hindi lane: the English rows of one paper of one sitting, and
 * where the committed Hindi readings and solutions live.
 */
import { join } from "node:path";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  checkNumbering,
  expectedNumbers,
  isPaperRow,
  noteFor,
  toEnglishPaper,
  type EnglishRow,
  type PaperKind,
  type RawRow,
  type Sitting,
} from "./lib";

export const EXAM_ID = "07700c16-a2e3-4101-9f25-4c7956dd4882"; // CDS

/** Committed: the Hindi readings (UPSC's print) and our Hindi solutions, the source of record. */
export const hindiPath = (sittingId: string, paper: PaperKind) => join(__dirname, "hindi", `${sittingId}-${paper}.txt`);
export const solutionPath = (sittingId: string, paper: PaperKind) => join(__dirname, "solutions", `${sittingId}-${paper}.txt`);

const SELECT = "id, question_number, pyq_note, text, context, solution, options(id, label, text, is_correct)";

export async function loadEnglishRows(client: SupabaseClient, sitting: Sitting, paper: PaperKind): Promise<EnglishRow[]> {
  const { data, error } = await client
    .from("questions")
    .select(SELECT)
    .eq("exam_id", EXAM_ID)
    .eq("question_kind", "pyq")
    .eq("pyq_year", sitting.year)
    .like("pyq_note", `${noteFor(sitting, paper)}%`);
  if (error) throw new Error(`read ${sitting.id} ${paper}: ${error.message}`);
  const all = (data ?? []) as unknown as (RawRow & { pyq_note: string | null })[];
  const mine = all.filter((r) => isPaperRow(r.pyq_note, sitting, paper));
  checkNumbering(
    mine.map((r) => Number(r.question_number)),
    expectedNumbers(sitting, paper),
    `${sitting.id} ${paper}`,
  );
  return toEnglishPaper(mine);
}
