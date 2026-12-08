import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_MO_SYMBOLS_NOTE } from "./symbols";
import { RMS6_MO_PUZZLES_NOTE } from "./puzzles";
import { RMS6_MO_REASONING_NOTE } from "./reasoning";

export { RMS6_OPERATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/mathematical-operations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-mo-` here and `rms6mo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/mathematical-operations.ts). Order matches `subtopicOrder`.
 */
export const RMS6_OPERATIONS_NOTES: Record<string, SubtopicNote> = {
  "rms6-mo-symbols": RMS6_MO_SYMBOLS_NOTE,
  "rms6-mo-puzzles": RMS6_MO_PUZZLES_NOTE,
  "rms6-mo-reasoning": RMS6_MO_REASONING_NOTE,
};

export const RMS6_OPERATIONS_SLUGS = Object.keys(RMS6_OPERATIONS_NOTES);
