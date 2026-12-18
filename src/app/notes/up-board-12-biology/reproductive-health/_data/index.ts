import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_RH_PROBLEMS_NOTE } from "./problems";
import { UP_BI_RH_POPULATION_NOTE } from "./population";
import { UP_BI_RH_MTP_NOTE } from "./mtp";
import { UP_BI_RH_STI_NOTE } from "./sti";
import { UP_BI_RH_INFERTILITY_NOTE } from "./infertility";

export { UP_BI_RH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/reproductive-health/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-rh-` here and `upbrh-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_RH_NOTES: Record<string, SubtopicNote> = {
  "upb-rh-problems": UP_BI_RH_PROBLEMS_NOTE,
  "upb-rh-population": UP_BI_RH_POPULATION_NOTE,
  "upb-rh-mtp": UP_BI_RH_MTP_NOTE,
  "upb-rh-sti": UP_BI_RH_STI_NOTE,
  "upb-rh-infertility": UP_BI_RH_INFERTILITY_NOTE,
};

export const UP_BI_RH_SLUGS = Object.keys(UP_BI_RH_NOTES);
