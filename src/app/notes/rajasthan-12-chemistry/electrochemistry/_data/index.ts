import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_EC_GALVANIC_NOTE } from "./galvanic";
import { RJ_CH_EC_CONDUCTANCE_NOTE } from "./conductance";
import { RJ_CH_EC_ELECTROLYSIS_NOTE } from "./electrolysis";
import { RJ_CH_EC_BATTERIES_NOTE } from "./batteries";
import { RJ_CH_EC_FUELCELLS_NOTE } from "./fuelcells";

export { RJ_CH_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/electrochemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-ec-` here and `rjcec-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_EC_NOTES: Record<string, SubtopicNote> = {
  "rjc-ec-galvanic": RJ_CH_EC_GALVANIC_NOTE,
  "rjc-ec-conductance": RJ_CH_EC_CONDUCTANCE_NOTE,
  "rjc-ec-electrolysis": RJ_CH_EC_ELECTROLYSIS_NOTE,
  "rjc-ec-batteries": RJ_CH_EC_BATTERIES_NOTE,
  "rjc-ec-fuelcells": RJ_CH_EC_FUELCELLS_NOTE,
};

export const RJ_CH_EC_SLUGS = Object.keys(RJ_CH_EC_NOTES);
