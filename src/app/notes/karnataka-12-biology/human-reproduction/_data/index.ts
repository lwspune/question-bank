import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_HR_MALE_NOTE } from "./male";
import { KA_BI_HR_FEMALE_NOTE } from "./female";
import { KA_BI_HR_GAMETOGENESIS_NOTE } from "./gametogenesis";
import { KA_BI_HR_MENSTRUAL_NOTE } from "./menstrual";
import { KA_BI_HR_FERTILISATION_NOTE } from "./fertilisation";
import { KA_BI_HR_PREGNANCY_NOTE } from "./pregnancy";
import { KA_BI_HR_PARTURITION_NOTE } from "./parturition";

export { KA_BI_HR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/human-reproduction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-hr-` here and `kabhr-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_HR_NOTES: Record<string, SubtopicNote> = {
  "kab-hr-male": KA_BI_HR_MALE_NOTE,
  "kab-hr-female": KA_BI_HR_FEMALE_NOTE,
  "kab-hr-gametogenesis": KA_BI_HR_GAMETOGENESIS_NOTE,
  "kab-hr-menstrual": KA_BI_HR_MENSTRUAL_NOTE,
  "kab-hr-fertilisation": KA_BI_HR_FERTILISATION_NOTE,
  "kab-hr-pregnancy": KA_BI_HR_PREGNANCY_NOTE,
  "kab-hr-parturition": KA_BI_HR_PARTURITION_NOTE,
};

export const KA_BI_HR_SLUGS = Object.keys(KA_BI_HR_NOTES);
