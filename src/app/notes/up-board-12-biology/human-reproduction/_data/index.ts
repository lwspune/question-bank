import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_HR_MALE_NOTE } from "./male";
import { UP_BI_HR_FEMALE_NOTE } from "./female";
import { UP_BI_HR_GAMETOGENESIS_NOTE } from "./gametogenesis";
import { UP_BI_HR_MENSTRUAL_NOTE } from "./menstrual";
import { UP_BI_HR_FERTILISATION_NOTE } from "./fertilisation";
import { UP_BI_HR_PREGNANCY_NOTE } from "./pregnancy";
import { UP_BI_HR_PARTURITION_NOTE } from "./parturition";

export { UP_BI_HR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/human-reproduction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-hr-` here and `upbhr-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_HR_NOTES: Record<string, SubtopicNote> = {
  "upb-hr-male": UP_BI_HR_MALE_NOTE,
  "upb-hr-female": UP_BI_HR_FEMALE_NOTE,
  "upb-hr-gametogenesis": UP_BI_HR_GAMETOGENESIS_NOTE,
  "upb-hr-menstrual": UP_BI_HR_MENSTRUAL_NOTE,
  "upb-hr-fertilisation": UP_BI_HR_FERTILISATION_NOTE,
  "upb-hr-pregnancy": UP_BI_HR_PREGNANCY_NOTE,
  "upb-hr-parturition": UP_BI_HR_PARTURITION_NOTE,
};

export const UP_BI_HR_SLUGS = Object.keys(UP_BI_HR_NOTES);
