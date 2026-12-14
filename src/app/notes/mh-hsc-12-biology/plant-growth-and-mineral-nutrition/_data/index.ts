import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_PG_PLANT_GROWTH_NOTE } from "./plant-growth";
import { HSC_BI_PG_PHASES_NOTE } from "./phases";
import { HSC_BI_PG_GROWTH_RATE_NOTE } from "./growth-rate";
import { HSC_BI_PG_GROWTH_CURVE_NOTE } from "./growth-curve";
import { HSC_BI_PG_DIFFERENTIATION_NOTE } from "./differentiation";
import { HSC_BI_PG_PLASTICITY_NOTE } from "./plasticity";
import { HSC_BI_PG_HORMONES_NOTE } from "./hormones";
import { HSC_BI_PG_PHOTOPERIODISM_NOTE } from "./photoperiodism";
import { HSC_BI_PG_VERNALIZATION_NOTE } from "./vernalization";
import { HSC_BI_PG_MINERAL_NOTE } from "./mineral";
import { HSC_BI_PG_NITROGEN_NOTE } from "./nitrogen";

export { HSC_BI_PG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/plant-growth-and-mineral-nutrition/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-pg-` here and `hscbpg-` on concept slugs.
 *
 * 11 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_PG_NOTES: Record<string, SubtopicNote> = {
  "hscb-pg-plant-growth": HSC_BI_PG_PLANT_GROWTH_NOTE,
  "hscb-pg-phases": HSC_BI_PG_PHASES_NOTE,
  "hscb-pg-growth-rate": HSC_BI_PG_GROWTH_RATE_NOTE,
  "hscb-pg-growth-curve": HSC_BI_PG_GROWTH_CURVE_NOTE,
  "hscb-pg-differentiation": HSC_BI_PG_DIFFERENTIATION_NOTE,
  "hscb-pg-plasticity": HSC_BI_PG_PLASTICITY_NOTE,
  "hscb-pg-hormones": HSC_BI_PG_HORMONES_NOTE,
  "hscb-pg-photoperiodism": HSC_BI_PG_PHOTOPERIODISM_NOTE,
  "hscb-pg-vernalization": HSC_BI_PG_VERNALIZATION_NOTE,
  "hscb-pg-mineral": HSC_BI_PG_MINERAL_NOTE,
  "hscb-pg-nitrogen": HSC_BI_PG_NITROGEN_NOTE,
};

export const HSC_BI_PG_SLUGS = Object.keys(HSC_BI_PG_NOTES);
