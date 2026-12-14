import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_AA_ARRANGEMENTS_NOTE } from "./arrangements";
import { MPSCS_AA_RANKING_NOTE } from "./ranking";
import { MPSCS_AA_DIRECTIONS_NOTE } from "./directions";

export { MPSCS_ANALYTICAL_ABILITY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-reasoning/analytical-ability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-aa-` here and `mpscsaa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/analytical-ability.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_ANALYTICAL_ABILITY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-aa-arrangements": MPSCS_AA_ARRANGEMENTS_NOTE,
  "mpscs-aa-ranking": MPSCS_AA_RANKING_NOTE,
  "mpscs-aa-directions": MPSCS_AA_DIRECTIONS_NOTE,
};

export const MPSCS_ANALYTICAL_ABILITY_SLUGS = Object.keys(MPSCS_ANALYTICAL_ABILITY_NOTES);
