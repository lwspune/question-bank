import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_LP_INTRO_NOTE } from "./intro";
import { BT_SC_LP_CELL_NOTE } from "./cell";
import { BT_SC_LP_AUTOTROPHIC_NOTE } from "./autotrophic";
import { BT_SC_LP_HETEROTROPHIC_NOTE } from "./heterotrophic";
import { BT_SC_LP_RESPIRATION_NOTE } from "./respiration";
import { BT_SC_LP_BLOOD_NOTE } from "./blood";
import { BT_SC_LP_PLANT_TRANSPORT_NOTE } from "./plant-transport";
import { BT_SC_LP_EXCRETION_NOTE } from "./excretion";

export { BT_SC_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/life-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-lp-` here and `btslp-` on concept slugs.
 *
 * 8 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_LP_NOTES: Record<string, SubtopicNote> = {
  "bts-lp-intro": BT_SC_LP_INTRO_NOTE,
  "bts-lp-cell": BT_SC_LP_CELL_NOTE,
  "bts-lp-autotrophic": BT_SC_LP_AUTOTROPHIC_NOTE,
  "bts-lp-heterotrophic": BT_SC_LP_HETEROTROPHIC_NOTE,
  "bts-lp-respiration": BT_SC_LP_RESPIRATION_NOTE,
  "bts-lp-blood": BT_SC_LP_BLOOD_NOTE,
  "bts-lp-plant-transport": BT_SC_LP_PLANT_TRANSPORT_NOTE,
  "bts-lp-excretion": BT_SC_LP_EXCRETION_NOTE,
};

export const BT_SC_LP_SLUGS = Object.keys(BT_SC_LP_NOTES);
