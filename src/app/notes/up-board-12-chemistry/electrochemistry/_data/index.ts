import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_EC_GALVANIC_NOTE } from "./galvanic";
import { UP_CH_EC_NERNST_NOTE } from "./nernst";
import { UP_CH_EC_CONDUCTANCE_NOTE } from "./conductance";
import { UP_CH_EC_ELECTROLYSIS_NOTE } from "./electrolysis";
import { UP_CH_EC_BATTERIES_NOTE } from "./batteries";
import { UP_CH_EC_FUEL_NOTE } from "./fuel";

export { UP_CH_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/electrochemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-ec-` here and `upcec-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_EC_NOTES: Record<string, SubtopicNote> = {
  "upc-ec-galvanic": UP_CH_EC_GALVANIC_NOTE,
  "upc-ec-nernst": UP_CH_EC_NERNST_NOTE,
  "upc-ec-conductance": UP_CH_EC_CONDUCTANCE_NOTE,
  "upc-ec-electrolysis": UP_CH_EC_ELECTROLYSIS_NOTE,
  "upc-ec-batteries": UP_CH_EC_BATTERIES_NOTE,
  "upc-ec-fuel": UP_CH_EC_FUEL_NOTE,
};

export const UP_CH_EC_SLUGS = Object.keys(UP_CH_EC_NOTES);
