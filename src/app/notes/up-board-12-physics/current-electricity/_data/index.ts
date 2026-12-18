import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_CE_OHM_NOTE } from "./ohm";
import { UP_PH_CE_DRIFT_NOTE } from "./drift";
import { UP_PH_CE_TEMPERATURE_NOTE } from "./temperature";
import { UP_PH_CE_POWER_NOTE } from "./power";
import { UP_PH_CE_COMBINATION_NOTE } from "./combination";
import { UP_PH_CE_CELLS_NOTE } from "./cells";
import { UP_PH_CE_KIRCHHOFF_NOTE } from "./kirchhoff";

export { UP_PH_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/current-electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-ce-` here and `uppce-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_CE_NOTES: Record<string, SubtopicNote> = {
  "upp-ce-ohm": UP_PH_CE_OHM_NOTE,
  "upp-ce-drift": UP_PH_CE_DRIFT_NOTE,
  "upp-ce-temperature": UP_PH_CE_TEMPERATURE_NOTE,
  "upp-ce-power": UP_PH_CE_POWER_NOTE,
  "upp-ce-combination": UP_PH_CE_COMBINATION_NOTE,
  "upp-ce-cells": UP_PH_CE_CELLS_NOTE,
  "upp-ce-kirchhoff": UP_PH_CE_KIRCHHOFF_NOTE,
};

export const UP_PH_CE_SLUGS = Object.keys(UP_PH_CE_NOTES);
