import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_SO_TYPES_NOTE } from "./types";
import { UP_CH_SO_CONCENTRATION_NOTE } from "./concentration";
import { UP_CH_SO_SOLUBILITY_NOTE } from "./solubility";
import { UP_CH_SO_VAPOUR_NOTE } from "./vapour";
import { UP_CH_SO_IDEAL_NOTE } from "./ideal";
import { UP_CH_SO_COLLIGATIVE_NOTE } from "./colligative";
import { UP_CH_SO_ABNORMAL_NOTE } from "./abnormal";

export { UP_CH_SO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/solutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-so-` here and `upcso-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_SO_NOTES: Record<string, SubtopicNote> = {
  "upc-so-types": UP_CH_SO_TYPES_NOTE,
  "upc-so-concentration": UP_CH_SO_CONCENTRATION_NOTE,
  "upc-so-solubility": UP_CH_SO_SOLUBILITY_NOTE,
  "upc-so-vapour": UP_CH_SO_VAPOUR_NOTE,
  "upc-so-ideal": UP_CH_SO_IDEAL_NOTE,
  "upc-so-colligative": UP_CH_SO_COLLIGATIVE_NOTE,
  "upc-so-abnormal": UP_CH_SO_ABNORMAL_NOTE,
};

export const UP_CH_SO_SLUGS = Object.keys(UP_CH_SO_NOTES);
