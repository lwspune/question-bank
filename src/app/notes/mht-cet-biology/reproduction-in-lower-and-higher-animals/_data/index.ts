import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_RL_ASEXUAL_NOTE } from "./asexual";
import { CET_BI_RL_SEXUAL_NOTE } from "./sexual";
import { CET_BI_RL_MENSTRUAL_NOTE } from "./menstrual";
import { CET_BI_RL_GAMETOGENESIS_NOTE } from "./gametogenesis";
import { CET_BI_RL_FERTILIZATION_NOTE } from "./fertilization";
import { CET_BI_RL_EMBRYONIC_NOTE } from "./embryonic";
import { CET_BI_RL_PREGNANCY_NOTE } from "./pregnancy";
import { CET_BI_RL_PLACENTA_NOTE } from "./placenta";
import { CET_BI_RL_PARTURITION_NOTE } from "./parturition";
import { CET_BI_RL_LACTATION_NOTE } from "./lactation";
import { CET_BI_RL_HEALTH_NOTE } from "./health";
import { CET_BI_RL_BIRTH_CONTROL_NOTE } from "./birth-control";
import { CET_BI_RL_STDS_NOTE } from "./stds";
import { CET_BI_RL_INFERTILITY_NOTE } from "./infertility";

export { CET_BI_RL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/reproduction-in-lower-and-higher-animals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-rl-` here and `cetbrl-` on concept slugs.
 *
 * 14 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_RL_NOTES: Record<string, SubtopicNote> = {
  "cetb-rl-asexual": CET_BI_RL_ASEXUAL_NOTE,
  "cetb-rl-sexual": CET_BI_RL_SEXUAL_NOTE,
  "cetb-rl-menstrual": CET_BI_RL_MENSTRUAL_NOTE,
  "cetb-rl-gametogenesis": CET_BI_RL_GAMETOGENESIS_NOTE,
  "cetb-rl-fertilization": CET_BI_RL_FERTILIZATION_NOTE,
  "cetb-rl-embryonic": CET_BI_RL_EMBRYONIC_NOTE,
  "cetb-rl-pregnancy": CET_BI_RL_PREGNANCY_NOTE,
  "cetb-rl-placenta": CET_BI_RL_PLACENTA_NOTE,
  "cetb-rl-parturition": CET_BI_RL_PARTURITION_NOTE,
  "cetb-rl-lactation": CET_BI_RL_LACTATION_NOTE,
  "cetb-rl-health": CET_BI_RL_HEALTH_NOTE,
  "cetb-rl-birth-control": CET_BI_RL_BIRTH_CONTROL_NOTE,
  "cetb-rl-stds": CET_BI_RL_STDS_NOTE,
  "cetb-rl-infertility": CET_BI_RL_INFERTILITY_NOTE,
};

export const CET_BI_RL_SLUGS = Object.keys(CET_BI_RL_NOTES);
