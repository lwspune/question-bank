import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_BC_SPECIES_NOTE } from "./species";
import { RJ_BI_BC_LOSS_NOTE } from "./loss";
import { RJ_BI_BC_CONSERVATION_NOTE } from "./conservation";

export { RJ_BI_BC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/biodiversity-and-conservation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-bc-` here and `rjbbc-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_BC_NOTES: Record<string, SubtopicNote> = {
  "rjb-bc-species": RJ_BI_BC_SPECIES_NOTE,
  "rjb-bc-loss": RJ_BI_BC_LOSS_NOTE,
  "rjb-bc-conservation": RJ_BI_BC_CONSERVATION_NOTE,
};

export const RJ_BI_BC_SLUGS = Object.keys(RJ_BI_BC_NOTES);
