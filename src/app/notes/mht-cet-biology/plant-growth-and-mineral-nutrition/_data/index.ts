import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_PG_PLANT_GROWTH_NOTE } from "./plant-growth";
import { CET_BI_PG_PHASES_NOTE } from "./phases";
import { CET_BI_PG_CONDITIONS_NOTE } from "./conditions";
import { CET_BI_PG_GROWTH_RATE_NOTE } from "./growth-rate";
import { CET_BI_PG_GROWTH_CURVE_NOTE } from "./growth-curve";
import { CET_BI_PG_DIFFERENTIATION_NOTE } from "./differentiation";
import { CET_BI_PG_PLASTICITY_NOTE } from "./plasticity";
import { CET_BI_PG_HORMONES_NOTE } from "./hormones";
import { CET_BI_PG_PHOTOPERIODISM_NOTE } from "./photoperiodism";
import { CET_BI_PG_VERNALIZATION_NOTE } from "./vernalization";
import { CET_BI_PG_MINERAL_NOTE } from "./mineral";
import { CET_BI_PG_NITROGEN_NOTE } from "./nitrogen";

export { CET_BI_PG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/plant-growth-and-mineral-nutrition/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-pg-` here and `cetbpg-` on concept slugs.
 *
 * 12 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_PG_NOTES: Record<string, SubtopicNote> = {
  "cetb-pg-plant-growth": CET_BI_PG_PLANT_GROWTH_NOTE,
  "cetb-pg-phases": CET_BI_PG_PHASES_NOTE,
  "cetb-pg-conditions": CET_BI_PG_CONDITIONS_NOTE,
  "cetb-pg-growth-rate": CET_BI_PG_GROWTH_RATE_NOTE,
  "cetb-pg-growth-curve": CET_BI_PG_GROWTH_CURVE_NOTE,
  "cetb-pg-differentiation": CET_BI_PG_DIFFERENTIATION_NOTE,
  "cetb-pg-plasticity": CET_BI_PG_PLASTICITY_NOTE,
  "cetb-pg-hormones": CET_BI_PG_HORMONES_NOTE,
  "cetb-pg-photoperiodism": CET_BI_PG_PHOTOPERIODISM_NOTE,
  "cetb-pg-vernalization": CET_BI_PG_VERNALIZATION_NOTE,
  "cetb-pg-mineral": CET_BI_PG_MINERAL_NOTE,
  "cetb-pg-nitrogen": CET_BI_PG_NITROGEN_NOTE,
};

export const CET_BI_PG_SLUGS = Object.keys(CET_BI_PG_NOTES);
