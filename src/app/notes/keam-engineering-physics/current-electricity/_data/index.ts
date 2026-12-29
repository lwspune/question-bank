import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_CE_DRIFT_NOTE } from "./drift";
import { KEP_CE_RESISTANCE_NOTE } from "./resistance";
import { KEP_CE_CIRCUITS_NOTE } from "./circuits";
import { KEP_CE_CELLS_NOTE } from "./cells";
import { KEP_CE_POWER_NOTE } from "./power";

export { KEP_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/current-electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-ce-` here and `kepce-` on concept slugs.
 *
 * 5 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_CE_NOTES: Record<string, SubtopicNote> = {
  "kep-ce-drift": KEP_CE_DRIFT_NOTE,
  "kep-ce-resistance": KEP_CE_RESISTANCE_NOTE,
  "kep-ce-circuits": KEP_CE_CIRCUITS_NOTE,
  "kep-ce-cells": KEP_CE_CELLS_NOTE,
  "kep-ce-power": KEP_CE_POWER_NOTE,
};

export const KEP_CE_SLUGS = Object.keys(KEP_CE_NOTES);
