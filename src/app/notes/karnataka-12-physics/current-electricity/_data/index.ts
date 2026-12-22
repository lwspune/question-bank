import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_CE_OHM_NOTE } from "./ohm";
import { KA_PH_CE_DRIFT_NOTE } from "./drift";
import { KA_PH_CE_TEMPERATURE_NOTE } from "./temperature";
import { KA_PH_CE_POWER_NOTE } from "./power";
import { KA_PH_CE_CELLS_NOTE } from "./cells";
import { KA_PH_CE_KIRCHHOFF_NOTE } from "./kirchhoff";

export { KA_PH_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/current-electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-ce-` here and `kapce-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_CE_NOTES: Record<string, SubtopicNote> = {
  "kap-ce-ohm": KA_PH_CE_OHM_NOTE,
  "kap-ce-drift": KA_PH_CE_DRIFT_NOTE,
  "kap-ce-temperature": KA_PH_CE_TEMPERATURE_NOTE,
  "kap-ce-power": KA_PH_CE_POWER_NOTE,
  "kap-ce-cells": KA_PH_CE_CELLS_NOTE,
  "kap-ce-kirchhoff": KA_PH_CE_KIRCHHOFF_NOTE,
};

export const KA_PH_CE_SLUGS = Object.keys(KA_PH_CE_NOTES);
