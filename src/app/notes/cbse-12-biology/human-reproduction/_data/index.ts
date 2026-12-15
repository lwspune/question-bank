import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_HR_MALE_NOTE } from "./male";
import { CB_BI_HR_FEMALE_NOTE } from "./female";
import { CB_BI_HR_GAMETOGENESIS_NOTE } from "./gametogenesis";
import { CB_BI_HR_MENSTRUAL_NOTE } from "./menstrual";
import { CB_BI_HR_FERTILISATION_NOTE } from "./fertilisation";
import { CB_BI_HR_PREGNANCY_NOTE } from "./pregnancy";
import { CB_BI_HR_PARTURITION_NOTE } from "./parturition";

export { CB_BI_HR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/human-reproduction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-hr-` here and `cbbhr-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_HR_NOTES: Record<string, SubtopicNote> = {
  "cbb-hr-male": CB_BI_HR_MALE_NOTE,
  "cbb-hr-female": CB_BI_HR_FEMALE_NOTE,
  "cbb-hr-gametogenesis": CB_BI_HR_GAMETOGENESIS_NOTE,
  "cbb-hr-menstrual": CB_BI_HR_MENSTRUAL_NOTE,
  "cbb-hr-fertilisation": CB_BI_HR_FERTILISATION_NOTE,
  "cbb-hr-pregnancy": CB_BI_HR_PREGNANCY_NOTE,
  "cbb-hr-parturition": CB_BI_HR_PARTURITION_NOTE,
};

export const CB_BI_HR_SLUGS = Object.keys(CB_BI_HR_NOTES);
