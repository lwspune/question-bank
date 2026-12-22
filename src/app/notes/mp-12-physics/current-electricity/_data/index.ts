import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_CE_OHM_NOTE } from "./ohm";
import { MP_PH_CE_DRIFT_NOTE } from "./drift";
import { MP_PH_CE_TEMPERATURE_NOTE } from "./temperature";
import { MP_PH_CE_POWER_NOTE } from "./power";
import { MP_PH_CE_CELLS_NOTE } from "./cells";
import { MP_PH_CE_KIRCHHOFF_NOTE } from "./kirchhoff";
import { MP_PH_CE_POTENTIOMETER_NOTE } from "./potentiometer";

export { MP_PH_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/current-electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-ce-` here and `mppce-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_CE_NOTES: Record<string, SubtopicNote> = {
  "mpp-ce-ohm": MP_PH_CE_OHM_NOTE,
  "mpp-ce-drift": MP_PH_CE_DRIFT_NOTE,
  "mpp-ce-temperature": MP_PH_CE_TEMPERATURE_NOTE,
  "mpp-ce-power": MP_PH_CE_POWER_NOTE,
  "mpp-ce-cells": MP_PH_CE_CELLS_NOTE,
  "mpp-ce-kirchhoff": MP_PH_CE_KIRCHHOFF_NOTE,
  "mpp-ce-potentiometer": MP_PH_CE_POTENTIOMETER_NOTE,
};

export const MP_PH_CE_SLUGS = Object.keys(MP_PH_CE_NOTES);
