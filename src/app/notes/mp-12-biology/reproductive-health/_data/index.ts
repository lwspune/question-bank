import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_RH_STRATEGIES_NOTE } from "./strategies";
import { MP_BI_RH_POPULATION_NOTE } from "./population";
import { MP_BI_RH_MTP_NOTE } from "./mtp";
import { MP_BI_RH_STI_NOTE } from "./sti";
import { MP_BI_RH_INFERTILITY_NOTE } from "./infertility";

export { MP_BI_RH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/reproductive-health/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-rh-` here and `mpbrh-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_RH_NOTES: Record<string, SubtopicNote> = {
  "mpb-rh-strategies": MP_BI_RH_STRATEGIES_NOTE,
  "mpb-rh-population": MP_BI_RH_POPULATION_NOTE,
  "mpb-rh-mtp": MP_BI_RH_MTP_NOTE,
  "mpb-rh-sti": MP_BI_RH_STI_NOTE,
  "mpb-rh-infertility": MP_BI_RH_INFERTILITY_NOTE,
};

export const MP_BI_RH_SLUGS = Object.keys(MP_BI_RH_NOTES);
