import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_RH_PROBLEMS_NOTE } from "./problems";
import { KA_BI_RH_POPULATION_NOTE } from "./population";
import { KA_BI_RH_MTP_NOTE } from "./mtp";
import { KA_BI_RH_STI_NOTE } from "./sti";
import { KA_BI_RH_INFERTILITY_NOTE } from "./infertility";

export { KA_BI_RH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/reproductive-health/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-rh-` here and `kabrh-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_RH_NOTES: Record<string, SubtopicNote> = {
  "kab-rh-problems": KA_BI_RH_PROBLEMS_NOTE,
  "kab-rh-population": KA_BI_RH_POPULATION_NOTE,
  "kab-rh-mtp": KA_BI_RH_MTP_NOTE,
  "kab-rh-sti": KA_BI_RH_STI_NOTE,
  "kab-rh-infertility": KA_BI_RH_INFERTILITY_NOTE,
};

export const KA_BI_RH_SLUGS = Object.keys(KA_BI_RH_NOTES);
