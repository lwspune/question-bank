import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_HR_MALE_NOTE } from "./male";
import { RJ_BI_HR_FEMALE_NOTE } from "./female";
import { RJ_BI_HR_GAMETOGENESIS_NOTE } from "./gametogenesis";
import { RJ_BI_HR_MENSTRUAL_NOTE } from "./menstrual";
import { RJ_BI_HR_PREGNANCY_NOTE } from "./pregnancy";
import { RJ_BI_HR_PARTURITION_NOTE } from "./parturition";

export { RJ_BI_HR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/human-reproduction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-hr-` here and `rjbhr-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_HR_NOTES: Record<string, SubtopicNote> = {
  "rjb-hr-male": RJ_BI_HR_MALE_NOTE,
  "rjb-hr-female": RJ_BI_HR_FEMALE_NOTE,
  "rjb-hr-gametogenesis": RJ_BI_HR_GAMETOGENESIS_NOTE,
  "rjb-hr-menstrual": RJ_BI_HR_MENSTRUAL_NOTE,
  "rjb-hr-pregnancy": RJ_BI_HR_PREGNANCY_NOTE,
  "rjb-hr-parturition": RJ_BI_HR_PARTURITION_NOTE,
};

export const RJ_BI_HR_SLUGS = Object.keys(RJ_BI_HR_NOTES);
