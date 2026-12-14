import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_LR_SERIES_NOTE } from "./series";
import { MPSCG_LR_CODING_NOTE } from "./coding";
import { MPSCG_LR_FIGURES_NOTE } from "./figures";
import { MPSCG_LR_RELATIONS_NOTE } from "./relations";
import { MPSCG_LR_DIRECTIONS_NOTE } from "./directions";
import { MPSCG_LR_CALENDARS_NOTE } from "./calendars";
import { MPSCG_LR_RANKING_NOTE } from "./ranking";
import { MPSCG_LR_PUZZLES_NOTE } from "./puzzles";
import { MPSCG_LR_SYLLOGISMS_NOTE } from "./syllogisms";
import { MPSCG_LR_CUBES_NOTE } from "./cubes";

export { MPSCG_LOGICAL_REASONING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-reasoning/logical-reasoning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-lr-` here and `mpscglr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/logical-reasoning.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_LOGICAL_REASONING_NOTES: Record<string, SubtopicNote> = {
  "mpscg-lr-series": MPSCG_LR_SERIES_NOTE,
  "mpscg-lr-coding": MPSCG_LR_CODING_NOTE,
  "mpscg-lr-figures": MPSCG_LR_FIGURES_NOTE,
  "mpscg-lr-relations": MPSCG_LR_RELATIONS_NOTE,
  "mpscg-lr-directions": MPSCG_LR_DIRECTIONS_NOTE,
  "mpscg-lr-calendars": MPSCG_LR_CALENDARS_NOTE,
  "mpscg-lr-ranking": MPSCG_LR_RANKING_NOTE,
  "mpscg-lr-puzzles": MPSCG_LR_PUZZLES_NOTE,
  "mpscg-lr-syllogisms": MPSCG_LR_SYLLOGISMS_NOTE,
  "mpscg-lr-cubes": MPSCG_LR_CUBES_NOTE,
};

export const MPSCG_LOGICAL_REASONING_SLUGS = Object.keys(MPSCG_LOGICAL_REASONING_NOTES);
