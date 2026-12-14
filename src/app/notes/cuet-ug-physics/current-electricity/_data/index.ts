import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_CE_DRIFT_NOTE } from "./drift";
import { CUET_PH_CE_COMBINATIONS_NOTE } from "./combinations";
import { CUET_PH_CE_CELLS_NOTE } from "./cells";
import { CUET_PH_CE_KIRCHHOFF_NOTE } from "./kirchhoff";

export { CUET_PH_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/current-electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-ce-` here and `cuetpce-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/current-electricity.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_CE_NOTES: Record<string, SubtopicNote> = {
  "cuetp-ce-drift": CUET_PH_CE_DRIFT_NOTE,
  "cuetp-ce-combinations": CUET_PH_CE_COMBINATIONS_NOTE,
  "cuetp-ce-cells": CUET_PH_CE_CELLS_NOTE,
  "cuetp-ce-kirchhoff": CUET_PH_CE_KIRCHHOFF_NOTE,
};

export const CUET_PH_CE_SLUGS = Object.keys(CUET_PH_CE_NOTES);
