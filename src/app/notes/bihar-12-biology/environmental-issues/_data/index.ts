import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_EI_AIR_NOTE } from "./air";
import { BH_BI_EI_WATER_NOTE } from "./water";
import { BH_BI_EI_OZONE_NOTE } from "./ozone";

export { BH_BI_EI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/environmental-issues/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-ei-` here and `bhbei-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_EI_NOTES: Record<string, SubtopicNote> = {
  "bhb-ei-air": BH_BI_EI_AIR_NOTE,
  "bhb-ei-water": BH_BI_EI_WATER_NOTE,
  "bhb-ei-ozone": BH_BI_EI_OZONE_NOTE,
};

export const BH_BI_EI_SLUGS = Object.keys(BH_BI_EI_NOTES);
