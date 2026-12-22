import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_BC_SPECIES_NOTE } from "./species";
import { MP_BI_BC_LOSS_NOTE } from "./loss";
import { MP_BI_BC_CONSERVATION_NOTE } from "./conservation";

export { MP_BI_BC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/biodiversity-and-conservation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-bc-` here and `mpbbc-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_BC_NOTES: Record<string, SubtopicNote> = {
  "mpb-bc-species": MP_BI_BC_SPECIES_NOTE,
  "mpb-bc-loss": MP_BI_BC_LOSS_NOTE,
  "mpb-bc-conservation": MP_BI_BC_CONSERVATION_NOTE,
};

export const MP_BI_BC_SLUGS = Object.keys(MP_BI_BC_NOTES);
