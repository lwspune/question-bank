import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S2_L1_NUTRITION_NOTE } from "./nutrition";
import { SSC_S2_L1_GLANDS_NOTE } from "./glands";
import { SSC_S2_L1_RESPIRATION_NOTE } from "./respiration";
import { SSC_S2_L1_DIVISION_NOTE } from "./division";
import { SSC_S2_L1_ABSORPTION_NOTE } from "./absorption";
import { SSC_S2_L1_OSMOSIS_NOTE } from "./osmosis";
import { SSC_S2_L1_TRANSPIRATION_NOTE } from "./transpiration";
import { SSC_S2_L1_BLOOD_NOTE } from "./blood";
import { SSC_S2_L1_EXCRETION_NOTE } from "./excretion";
import { SSC_S2_L1_KIDNEYS_NOTE } from "./kidneys";

export { SSC_S2_L1_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-2/life-processes-in-living-organisms-part-1/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss2-l1-` here and `ss2l1-` on concept slugs.
 *
 * 10 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S2_L1_NOTES: Record<string, SubtopicNote> = {
  "ss2-l1-nutrition": SSC_S2_L1_NUTRITION_NOTE,
  "ss2-l1-glands": SSC_S2_L1_GLANDS_NOTE,
  "ss2-l1-respiration": SSC_S2_L1_RESPIRATION_NOTE,
  "ss2-l1-division": SSC_S2_L1_DIVISION_NOTE,
  "ss2-l1-absorption": SSC_S2_L1_ABSORPTION_NOTE,
  "ss2-l1-osmosis": SSC_S2_L1_OSMOSIS_NOTE,
  "ss2-l1-transpiration": SSC_S2_L1_TRANSPIRATION_NOTE,
  "ss2-l1-blood": SSC_S2_L1_BLOOD_NOTE,
  "ss2-l1-excretion": SSC_S2_L1_EXCRETION_NOTE,
  "ss2-l1-kidneys": SSC_S2_L1_KIDNEYS_NOTE,
};

export const SSC_S2_L1_SLUGS = Object.keys(SSC_S2_L1_NOTES);
