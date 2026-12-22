import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_CE_OHM_NOTE } from "./ohm";
import { RJ_PH_CE_DRIFT_NOTE } from "./drift";
import { RJ_PH_CE_TEMPERATURE_NOTE } from "./temperature";
import { RJ_PH_CE_COMBINATION_NOTE } from "./combination";
import { RJ_PH_CE_CELLS_NOTE } from "./cells";
import { RJ_PH_CE_KIRCHHOFF_NOTE } from "./kirchhoff";
import { RJ_PH_CE_POTENTIOMETER_NOTE } from "./potentiometer";

export { RJ_PH_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/current-electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-ce-` here and `rjpce-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_CE_NOTES: Record<string, SubtopicNote> = {
  "rjp-ce-ohm": RJ_PH_CE_OHM_NOTE,
  "rjp-ce-drift": RJ_PH_CE_DRIFT_NOTE,
  "rjp-ce-temperature": RJ_PH_CE_TEMPERATURE_NOTE,
  "rjp-ce-combination": RJ_PH_CE_COMBINATION_NOTE,
  "rjp-ce-cells": RJ_PH_CE_CELLS_NOTE,
  "rjp-ce-kirchhoff": RJ_PH_CE_KIRCHHOFF_NOTE,
  "rjp-ce-potentiometer": RJ_PH_CE_POTENTIOMETER_NOTE,
};

export const RJ_PH_CE_SLUGS = Object.keys(RJ_PH_CE_NOTES);
