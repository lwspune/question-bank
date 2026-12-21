/**
 * IO for the NDA Hindi lane: the English rows of one paper of one sitting, and
 * where the committed Hindi readings and solutions live.
 */
import { join } from "node:path";
import type { SupabaseClient } from "@supabase/supabase-js";
import { HINDI_PAPERS, toEnglishPaper, type EnglishRow, type PaperKind, type RawRow, type Sitting } from "./lib";

export const EXAM_ID = "e4e753d1-c84a-45a8-93ad-6f0bf9733c95"; // NDA (scripts/nda-pyq/config.ts)

/** Committed: the Hindi readings (UPSC's print) and our Hindi solutions, the source of record. */
export const hindiPath = (sittingId: string, paper: PaperKind) => join(__dirname, "hindi", `${sittingId}-${paper}.txt`);
export const solutionPath = (sittingId: string, paper: PaperKind) => join(__dirname, "solutions", `${sittingId}-${paper}.txt`);

const SELECT = "id, question_number, text, context, solution, subject:subjects(name), options(id, label, text, is_correct)";

export async function loadEnglishRows(client: SupabaseClient, sitting: Sitting, paper: PaperKind): Promise<EnglishRow[]> {
  const { data, error } = await client
    .from("questions")
    .select(SELECT)
    .eq("exam_id", EXAM_ID)
    .eq("question_kind", "pyq")
    .eq("pyq_year", sitting.year)
    .eq("pyq_note", sitting.note);
  if (error) throw new Error(`read ${sitting.id}: ${error.message}`);
  const all = (data ?? []) as unknown as (RawRow & { subject: { name: string } | null })[];
  // Paper I is Mathematics; Paper II's Hindi part is every GAT subject but English.
  const mine = all.filter((r) => (paper === "maths") === (r.subject?.name === "Mathematics") && r.subject?.name !== "English");
  const rows = toEnglishPaper(mine);
  const { first, last } = HINDI_PAPERS[paper];
  const expected = last - first + 1;
  const outside = rows.filter((r) => Number(r.paper.ref) < first || Number(r.paper.ref) > last);
  if (outside.length) throw new Error(`${sitting.id} ${paper}: rows numbered outside ${first}-${last}: ${outside.map((r) => r.paper.ref).join(", ")}`);
  if (rows.length !== expected) throw new Error(`${sitting.id} ${paper}: ${rows.length} rows, expected ${expected}`);
  return rows;
}
