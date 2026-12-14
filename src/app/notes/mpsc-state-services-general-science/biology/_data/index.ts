import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_BI_CELLS_NOTE } from "./cells";
import { MPSCS_BI_GENES_NOTE } from "./genes";
import { MPSCS_BI_RESPIRATION_NOTE } from "./respiration";
import { MPSCS_BI_PLANT_PHYSIOLOGY_NOTE } from "./plant-physiology";
import { MPSCS_BI_PLANT_GROUPS_NOTE } from "./plant-groups";
import { MPSCS_BI_USEFUL_PLANTS_NOTE } from "./useful-plants";
import { MPSCS_BI_CLASSIFICATION_NOTE } from "./classification";
import { MPSCS_BI_ANIMALS_NOTE } from "./animals";
import { MPSCS_BI_CIRCULATION_NOTE } from "./circulation";
import { MPSCS_BI_HORMONES_NOTE } from "./hormones";
import { MPSCS_BI_SKELETON_NOTE } from "./skeleton";

export { MPSCS_BIOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-general-science/biology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-bi-` here and `mpscsbi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/biology.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_BIOLOGY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-bi-cells": MPSCS_BI_CELLS_NOTE,
  "mpscs-bi-genes": MPSCS_BI_GENES_NOTE,
  "mpscs-bi-respiration": MPSCS_BI_RESPIRATION_NOTE,
  "mpscs-bi-plant-physiology": MPSCS_BI_PLANT_PHYSIOLOGY_NOTE,
  "mpscs-bi-plant-groups": MPSCS_BI_PLANT_GROUPS_NOTE,
  "mpscs-bi-useful-plants": MPSCS_BI_USEFUL_PLANTS_NOTE,
  "mpscs-bi-classification": MPSCS_BI_CLASSIFICATION_NOTE,
  "mpscs-bi-animals": MPSCS_BI_ANIMALS_NOTE,
  "mpscs-bi-circulation": MPSCS_BI_CIRCULATION_NOTE,
  "mpscs-bi-hormones": MPSCS_BI_HORMONES_NOTE,
  "mpscs-bi-skeleton": MPSCS_BI_SKELETON_NOTE,
};

export const MPSCS_BIOLOGY_SLUGS = Object.keys(MPSCS_BIOLOGY_NOTES);
