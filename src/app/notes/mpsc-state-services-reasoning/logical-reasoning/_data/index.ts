import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_LR_SERIES_NOTE } from "./series";
import { MPSCS_LR_RELATIONS_NOTE } from "./relations";
import { MPSCS_LR_SYLLOGISMS_NOTE } from "./syllogisms";
import { MPSCS_LR_ARGUMENTS_NOTE } from "./arguments";

export { MPSCS_LOGICAL_REASONING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-reasoning/logical-reasoning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-lr-` here and `mpscslr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/logical-reasoning.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_LOGICAL_REASONING_NOTES: Record<string, SubtopicNote> = {
  "mpscs-lr-series": MPSCS_LR_SERIES_NOTE,
  "mpscs-lr-relations": MPSCS_LR_RELATIONS_NOTE,
  "mpscs-lr-syllogisms": MPSCS_LR_SYLLOGISMS_NOTE,
  "mpscs-lr-arguments": MPSCS_LR_ARGUMENTS_NOTE,
};

export const MPSCS_LOGICAL_REASONING_SLUGS = Object.keys(MPSCS_LOGICAL_REASONING_NOTES);
