import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_HR_MALE_NOTE } from "./male";
import { MP_BI_HR_FEMALE_NOTE } from "./female";
import { MP_BI_HR_GAMETOGENESIS_NOTE } from "./gametogenesis";
import { MP_BI_HR_MENSTRUAL_NOTE } from "./menstrual";
import { MP_BI_HR_FERTILISATION_NOTE } from "./fertilisation";
import { MP_BI_HR_PREGNANCY_NOTE } from "./pregnancy";
import { MP_BI_HR_PARTURITION_NOTE } from "./parturition";

export { MP_BI_HR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/human-reproduction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-hr-` here and `mpbhr-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_HR_NOTES: Record<string, SubtopicNote> = {
  "mpb-hr-male": MP_BI_HR_MALE_NOTE,
  "mpb-hr-female": MP_BI_HR_FEMALE_NOTE,
  "mpb-hr-gametogenesis": MP_BI_HR_GAMETOGENESIS_NOTE,
  "mpb-hr-menstrual": MP_BI_HR_MENSTRUAL_NOTE,
  "mpb-hr-fertilisation": MP_BI_HR_FERTILISATION_NOTE,
  "mpb-hr-pregnancy": MP_BI_HR_PREGNANCY_NOTE,
  "mpb-hr-parturition": MP_BI_HR_PARTURITION_NOTE,
};

export const MP_BI_HR_SLUGS = Object.keys(MP_BI_HR_NOTES);
