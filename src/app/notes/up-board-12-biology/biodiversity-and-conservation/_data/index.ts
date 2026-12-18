import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_BC_IMPORTANCE_NOTE } from "./importance";
import { UP_BI_BC_LOSS_NOTE } from "./loss";
import { UP_BI_BC_CONSERVATION_NOTE } from "./conservation";

export { UP_BI_BC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/biodiversity-and-conservation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-bc-` here and `upbbc-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_BC_NOTES: Record<string, SubtopicNote> = {
  "upb-bc-importance": UP_BI_BC_IMPORTANCE_NOTE,
  "upb-bc-loss": UP_BI_BC_LOSS_NOTE,
  "upb-bc-conservation": UP_BI_BC_CONSERVATION_NOTE,
};

export const UP_BI_BC_SLUGS = Object.keys(UP_BI_BC_NOTES);
