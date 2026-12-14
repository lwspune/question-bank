import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_BI_PLANT_GROUPS_NOTE } from "./plant-groups";
import { MPSCG_BI_CLASSIFICATION_NOTE } from "./classification";
import { MPSCG_BI_LOWER_INVERTEBRATES_NOTE } from "./lower-invertebrates";
import { MPSCG_BI_HIGHER_INVERTEBRATES_NOTE } from "./higher-invertebrates";
import { MPSCG_BI_FISHES_AMPHIBIANS_NOTE } from "./fishes-amphibians";
import { MPSCG_BI_REPTILES_MAMMALS_NOTE } from "./reptiles-mammals";
import { MPSCG_BI_HUMAN_BODY_NOTE } from "./human-body";
import { MPSCG_BI_SENSES_NOTE } from "./senses";
import { MPSCG_BI_GENETICS_NOTE } from "./genetics";
import { MPSCG_BI_MICROBES_NOTE } from "./microbes";
import { MPSCG_BI_PLANT_NUTRITION_NOTE } from "./plant-nutrition";
import { MPSCG_BI_NITROGEN_NOTE } from "./nitrogen";
import { MPSCG_BI_PLANT_DISEASES_NOTE } from "./plant-diseases";

export { MPSCG_BIOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-general-science/biology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-bi-` here and `mpscgbi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/biology.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_BIOLOGY_NOTES: Record<string, SubtopicNote> = {
  "mpscg-bi-plant-groups": MPSCG_BI_PLANT_GROUPS_NOTE,
  "mpscg-bi-classification": MPSCG_BI_CLASSIFICATION_NOTE,
  "mpscg-bi-lower-invertebrates": MPSCG_BI_LOWER_INVERTEBRATES_NOTE,
  "mpscg-bi-higher-invertebrates": MPSCG_BI_HIGHER_INVERTEBRATES_NOTE,
  "mpscg-bi-fishes-amphibians": MPSCG_BI_FISHES_AMPHIBIANS_NOTE,
  "mpscg-bi-reptiles-mammals": MPSCG_BI_REPTILES_MAMMALS_NOTE,
  "mpscg-bi-human-body": MPSCG_BI_HUMAN_BODY_NOTE,
  "mpscg-bi-senses": MPSCG_BI_SENSES_NOTE,
  "mpscg-bi-genetics": MPSCG_BI_GENETICS_NOTE,
  "mpscg-bi-microbes": MPSCG_BI_MICROBES_NOTE,
  "mpscg-bi-plant-nutrition": MPSCG_BI_PLANT_NUTRITION_NOTE,
  "mpscg-bi-nitrogen": MPSCG_BI_NITROGEN_NOTE,
  "mpscg-bi-plant-diseases": MPSCG_BI_PLANT_DISEASES_NOTE,
};

export const MPSCG_BIOLOGY_SLUGS = Object.keys(MPSCG_BIOLOGY_NOTES);
