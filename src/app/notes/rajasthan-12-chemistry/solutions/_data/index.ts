import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_SO_TYPES_NOTE } from "./types";
import { RJ_CH_SO_CONCENTRATION_NOTE } from "./concentration";
import { RJ_CH_SO_SOLUBILITY_NOTE } from "./solubility";
import { RJ_CH_SO_VAPOUR_NOTE } from "./vapour";
import { RJ_CH_SO_IDEAL_NOTE } from "./ideal";
import { RJ_CH_SO_COLLIGATIVE_NOTE } from "./colligative";
import { RJ_CH_SO_ABNORMAL_NOTE } from "./abnormal";

export { RJ_CH_SO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/solutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-so-` here and `rjcso-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_SO_NOTES: Record<string, SubtopicNote> = {
  "rjc-so-types": RJ_CH_SO_TYPES_NOTE,
  "rjc-so-concentration": RJ_CH_SO_CONCENTRATION_NOTE,
  "rjc-so-solubility": RJ_CH_SO_SOLUBILITY_NOTE,
  "rjc-so-vapour": RJ_CH_SO_VAPOUR_NOTE,
  "rjc-so-ideal": RJ_CH_SO_IDEAL_NOTE,
  "rjc-so-colligative": RJ_CH_SO_COLLIGATIVE_NOTE,
  "rjc-so-abnormal": RJ_CH_SO_ABNORMAL_NOTE,
};

export const RJ_CH_SO_SLUGS = Object.keys(RJ_CH_SO_NOTES);
