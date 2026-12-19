import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_SO_TYPES_NOTE } from "./types";
import { BH_CH_SO_CONCENTRATION_NOTE } from "./concentration";
import { BH_CH_SO_IDEAL_NOTE } from "./ideal";
import { BH_CH_SO_COLLIGATIVE_NOTE } from "./colligative";
import { BH_CH_SO_ABNORMAL_NOTE } from "./abnormal";

export { BH_CH_SO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/solutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-so-` here and `bhcso-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_SO_NOTES: Record<string, SubtopicNote> = {
  "bhc-so-types": BH_CH_SO_TYPES_NOTE,
  "bhc-so-concentration": BH_CH_SO_CONCENTRATION_NOTE,
  "bhc-so-ideal": BH_CH_SO_IDEAL_NOTE,
  "bhc-so-colligative": BH_CH_SO_COLLIGATIVE_NOTE,
  "bhc-so-abnormal": BH_CH_SO_ABNORMAL_NOTE,
};

export const BH_CH_SO_SLUGS = Object.keys(BH_CH_SO_NOTES);
