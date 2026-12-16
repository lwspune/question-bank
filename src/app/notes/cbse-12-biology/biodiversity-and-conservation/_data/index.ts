import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_BC_SPECIES_NOTE } from "./species";
import { CB_BI_BC_IMPORTANCE_NOTE } from "./importance";
import { CB_BI_BC_LOSS_NOTE } from "./loss";
import { CB_BI_BC_CONSERVATION_NOTE } from "./conservation";

export { CB_BI_BC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/biodiversity-and-conservation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `cbb-bc-` here and `cbbbc-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_BC_NOTES: Record<string, SubtopicNote> = {
  "cbb-bc-species": CB_BI_BC_SPECIES_NOTE,
  "cbb-bc-importance": CB_BI_BC_IMPORTANCE_NOTE,
  "cbb-bc-loss": CB_BI_BC_LOSS_NOTE,
  "cbb-bc-conservation": CB_BI_BC_CONSERVATION_NOTE,
};

export const CB_BI_BC_SLUGS = Object.keys(CB_BI_BC_NOTES);
