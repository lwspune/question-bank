import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_BC_RICHNESS_NOTE } from "./richness";
import { BH_BI_BC_EXTINCTION_NOTE } from "./extinction";
import { BH_BI_BC_PROTECTION_NOTE } from "./protection";

export { BH_BI_BC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/biodiversity-and-conservation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-bc-` here and `bhbbc-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_BC_NOTES: Record<string, SubtopicNote> = {
  "bhb-bc-richness": BH_BI_BC_RICHNESS_NOTE,
  "bhb-bc-extinction": BH_BI_BC_EXTINCTION_NOTE,
  "bhb-bc-protection": BH_BI_BC_PROTECTION_NOTE,
};

export const BH_BI_BC_SLUGS = Object.keys(BH_BI_BC_NOTES);
