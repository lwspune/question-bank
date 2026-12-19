import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_EC_CELLS_NOTE } from "./cells";
import { BH_CH_EC_GALVANIC_NOTE } from "./galvanic";
import { BH_CH_EC_CONDUCTANCE_NOTE } from "./conductance";
import { BH_CH_EC_ELECTROLYSIS_NOTE } from "./electrolysis";
import { BH_CH_EC_BATTERIES_NOTE } from "./batteries";
import { BH_CH_EC_CORROSION_NOTE } from "./corrosion";

export { BH_CH_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/electrochemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-ec-` here and `bhcec-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_EC_NOTES: Record<string, SubtopicNote> = {
  "bhc-ec-cells": BH_CH_EC_CELLS_NOTE,
  "bhc-ec-galvanic": BH_CH_EC_GALVANIC_NOTE,
  "bhc-ec-conductance": BH_CH_EC_CONDUCTANCE_NOTE,
  "bhc-ec-electrolysis": BH_CH_EC_ELECTROLYSIS_NOTE,
  "bhc-ec-batteries": BH_CH_EC_BATTERIES_NOTE,
  "bhc-ec-corrosion": BH_CH_EC_CORROSION_NOTE,
};

export const BH_CH_EC_SLUGS = Object.keys(BH_CH_EC_NOTES);
