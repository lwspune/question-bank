import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_BN_PERCENTAGES_NOTE } from "./percentages";
import { MPSCS_BN_RATIOS_NOTE } from "./ratios";
import { MPSCS_BN_SPEED_NOTE } from "./speed";
import { MPSCS_BN_COUNTING_NOTE } from "./counting";
import { MPSCS_BN_NUMBERS_NOTE } from "./numbers";
import { MPSCS_BN_GEOMETRY_NOTE } from "./geometry";

export { MPSCS_BASIC_NUMERACY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-reasoning/basic-numeracy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-bn-` here and `mpscsbn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/basic-numeracy.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_BASIC_NUMERACY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-bn-percentages": MPSCS_BN_PERCENTAGES_NOTE,
  "mpscs-bn-ratios": MPSCS_BN_RATIOS_NOTE,
  "mpscs-bn-speed": MPSCS_BN_SPEED_NOTE,
  "mpscs-bn-counting": MPSCS_BN_COUNTING_NOTE,
  "mpscs-bn-numbers": MPSCS_BN_NUMBERS_NOTE,
  "mpscs-bn-geometry": MPSCS_BN_GEOMETRY_NOTE,
};

export const MPSCS_BASIC_NUMERACY_SLUGS = Object.keys(MPSCS_BASIC_NUMERACY_NOTES);
