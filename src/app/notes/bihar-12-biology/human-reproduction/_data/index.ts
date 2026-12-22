import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_HR_MALE_NOTE } from "./male";
import { BH_BI_HR_GAMETOGENESIS_NOTE } from "./gametogenesis";
import { BH_BI_HR_MENSTRUAL_NOTE } from "./menstrual";
import { BH_BI_HR_FERTILISATION_NOTE } from "./fertilisation";
import { BH_BI_HR_PREGNANCY_NOTE } from "./pregnancy";

export { BH_BI_HR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/human-reproduction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-hr-` here and `bhbhr-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_HR_NOTES: Record<string, SubtopicNote> = {
  "bhb-hr-male": BH_BI_HR_MALE_NOTE,
  "bhb-hr-gametogenesis": BH_BI_HR_GAMETOGENESIS_NOTE,
  "bhb-hr-menstrual": BH_BI_HR_MENSTRUAL_NOTE,
  "bhb-hr-fertilisation": BH_BI_HR_FERTILISATION_NOTE,
  "bhb-hr-pregnancy": BH_BI_HR_PREGNANCY_NOTE,
};

export const BH_BI_HR_SLUGS = Object.keys(BH_BI_HR_NOTES);
