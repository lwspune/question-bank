import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_CE_CELL_NOTE } from "./cell";

export { RMS9_CELL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/cell-structure-and-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-ce-` here and `rms9ce-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/cell-structure-and-functions.ts). Order matches `subtopicOrder`.
 */
export const RMS9_CELL_NOTES: Record<string, SubtopicNote> = {
  "rms9-ce-cell": RMS9_CE_CELL_NOTE,
};

export const RMS9_CELL_SLUGS = Object.keys(RMS9_CELL_NOTES);
