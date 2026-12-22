import type { SubtopicNote } from "@/app/notes/_types";
import { KA_CH_SO_TYPES_NOTE } from "./types";
import { KA_CH_SO_CONCENTRATION_NOTE } from "./concentration";
import { KA_CH_SO_SOLUBILITY_NOTE } from "./solubility";
import { KA_CH_SO_RAOULT_NOTE } from "./raoult";
import { KA_CH_SO_IDEAL_NOTE } from "./ideal";
import { KA_CH_SO_COLLIGATIVE_NOTE } from "./colligative";
import { KA_CH_SO_ABNORMAL_NOTE } from "./abnormal";

export { KA_CH_SO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-chemistry/solutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kac-so-` here and `kacso-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_CH_SO_NOTES: Record<string, SubtopicNote> = {
  "kac-so-types": KA_CH_SO_TYPES_NOTE,
  "kac-so-concentration": KA_CH_SO_CONCENTRATION_NOTE,
  "kac-so-solubility": KA_CH_SO_SOLUBILITY_NOTE,
  "kac-so-raoult": KA_CH_SO_RAOULT_NOTE,
  "kac-so-ideal": KA_CH_SO_IDEAL_NOTE,
  "kac-so-colligative": KA_CH_SO_COLLIGATIVE_NOTE,
  "kac-so-abnormal": KA_CH_SO_ABNORMAL_NOTE,
};

export const KA_CH_SO_SLUGS = Object.keys(KA_CH_SO_NOTES);
