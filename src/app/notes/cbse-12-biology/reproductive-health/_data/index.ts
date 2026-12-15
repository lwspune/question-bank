import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_RH_PROBLEMS_NOTE } from "./problems";
import { CB_BI_RH_POPULATION_NOTE } from "./population";
import { CB_BI_RH_MTP_NOTE } from "./mtp";
import { CB_BI_RH_STI_NOTE } from "./sti";
import { CB_BI_RH_INFERTILITY_NOTE } from "./infertility";

export { CB_BI_RH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/reproductive-health/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-rh-` here and `cbbrh-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_RH_NOTES: Record<string, SubtopicNote> = {
  "cbb-rh-problems": CB_BI_RH_PROBLEMS_NOTE,
  "cbb-rh-population": CB_BI_RH_POPULATION_NOTE,
  "cbb-rh-mtp": CB_BI_RH_MTP_NOTE,
  "cbb-rh-sti": CB_BI_RH_STI_NOTE,
  "cbb-rh-infertility": CB_BI_RH_INFERTILITY_NOTE,
};

export const CB_BI_RH_SLUGS = Object.keys(CB_BI_RH_NOTES);
