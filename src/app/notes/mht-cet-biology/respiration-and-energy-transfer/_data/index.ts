import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_RA_ATP_NOTE } from "./atp";
import { CET_BI_RA_GLYCOLYSIS_NOTE } from "./glycolysis";
import { CET_BI_RA_FERMENTATION_NOTE } from "./fermentation";
import { CET_BI_RA_KREBS_NOTE } from "./krebs";
import { CET_BI_RA_ETS_NOTE } from "./ets";
import { CET_BI_RA_STEPWISE_NOTE } from "./stepwise";

export { CET_BI_RA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/respiration-and-energy-transfer/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-ra-` here and `cetbra-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_RA_NOTES: Record<string, SubtopicNote> = {
  "cetb-ra-atp": CET_BI_RA_ATP_NOTE,
  "cetb-ra-glycolysis": CET_BI_RA_GLYCOLYSIS_NOTE,
  "cetb-ra-fermentation": CET_BI_RA_FERMENTATION_NOTE,
  "cetb-ra-krebs": CET_BI_RA_KREBS_NOTE,
  "cetb-ra-ets": CET_BI_RA_ETS_NOTE,
  "cetb-ra-stepwise": CET_BI_RA_STEPWISE_NOTE,
};

export const CET_BI_RA_SLUGS = Object.keys(CET_BI_RA_NOTES);
