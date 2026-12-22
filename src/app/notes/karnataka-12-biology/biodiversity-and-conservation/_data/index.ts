import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_BC_SPECIES_NOTE } from "./species";
import { KA_BI_BC_LOSS_NOTE } from "./loss";
import { KA_BI_BC_CONSERVATION_NOTE } from "./conservation";

export { KA_BI_BC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/biodiversity-and-conservation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-bc-` here and `kabbc-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_BC_NOTES: Record<string, SubtopicNote> = {
  "kab-bc-species": KA_BI_BC_SPECIES_NOTE,
  "kab-bc-loss": KA_BI_BC_LOSS_NOTE,
  "kab-bc-conservation": KA_BI_BC_CONSERVATION_NOTE,
};

export const KA_BI_BC_SLUGS = Object.keys(KA_BI_BC_NOTES);
