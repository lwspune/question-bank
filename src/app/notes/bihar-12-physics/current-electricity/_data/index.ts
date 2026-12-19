import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_CE_OHM_NOTE } from "./ohm";
import { BH_PH_CE_DRIFT_NOTE } from "./drift";
import { BH_PH_CE_TEMPERATURE_NOTE } from "./temperature";
import { BH_PH_CE_POWER_NOTE } from "./power";
import { BH_PH_CE_COMBINATION_NOTE } from "./combination";
import { BH_PH_CE_CELLS_NOTE } from "./cells";
import { BH_PH_CE_KIRCHHOFF_NOTE } from "./kirchhoff";
import { BH_PH_CE_POTENTIOMETER_NOTE } from "./potentiometer";

export { BH_PH_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/current-electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-ce-` here and `bhpce-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_CE_NOTES: Record<string, SubtopicNote> = {
  "bhp-ce-ohm": BH_PH_CE_OHM_NOTE,
  "bhp-ce-drift": BH_PH_CE_DRIFT_NOTE,
  "bhp-ce-temperature": BH_PH_CE_TEMPERATURE_NOTE,
  "bhp-ce-power": BH_PH_CE_POWER_NOTE,
  "bhp-ce-combination": BH_PH_CE_COMBINATION_NOTE,
  "bhp-ce-cells": BH_PH_CE_CELLS_NOTE,
  "bhp-ce-kirchhoff": BH_PH_CE_KIRCHHOFF_NOTE,
  "bhp-ce-potentiometer": BH_PH_CE_POTENTIOMETER_NOTE,
};

export const BH_PH_CE_SLUGS = Object.keys(BH_PH_CE_NOTES);
