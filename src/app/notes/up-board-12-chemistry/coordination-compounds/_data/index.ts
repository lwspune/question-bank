import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_CC_WERNER_NOTE } from "./werner";
import { UP_CH_CC_TERMS_NOTE } from "./terms";
import { UP_CH_CC_NOMENCLATURE_NOTE } from "./nomenclature";
import { UP_CH_CC_ISOMERISM_NOTE } from "./isomerism";
import { UP_CH_CC_BONDING_NOTE } from "./bonding";
import { UP_CH_CC_APPLICATIONS_NOTE } from "./applications";

export { UP_CH_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/coordination-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-cc-` here and `upccc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_CC_NOTES: Record<string, SubtopicNote> = {
  "upc-cc-werner": UP_CH_CC_WERNER_NOTE,
  "upc-cc-terms": UP_CH_CC_TERMS_NOTE,
  "upc-cc-nomenclature": UP_CH_CC_NOMENCLATURE_NOTE,
  "upc-cc-isomerism": UP_CH_CC_ISOMERISM_NOTE,
  "upc-cc-bonding": UP_CH_CC_BONDING_NOTE,
  "upc-cc-applications": UP_CH_CC_APPLICATIONS_NOTE,
};

export const UP_CH_CC_SLUGS = Object.keys(UP_CH_CC_NOTES);
