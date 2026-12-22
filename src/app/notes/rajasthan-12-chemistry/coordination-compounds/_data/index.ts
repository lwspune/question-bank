import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_CC_TERMS_NOTE } from "./terms";
import { RJ_CH_CC_NAMING_NOTE } from "./naming";
import { RJ_CH_CC_ISOMERS_NOTE } from "./isomers";
import { RJ_CH_CC_BONDING_NOTE } from "./bonding";
import { RJ_CH_CC_CARBONYLS_NOTE } from "./carbonyls";

export { RJ_CH_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/coordination-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-cc-` here and `rjccc-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_CC_NOTES: Record<string, SubtopicNote> = {
  "rjc-cc-terms": RJ_CH_CC_TERMS_NOTE,
  "rjc-cc-naming": RJ_CH_CC_NAMING_NOTE,
  "rjc-cc-isomers": RJ_CH_CC_ISOMERS_NOTE,
  "rjc-cc-bonding": RJ_CH_CC_BONDING_NOTE,
  "rjc-cc-carbonyls": RJ_CH_CC_CARBONYLS_NOTE,
};

export const RJ_CH_CC_SLUGS = Object.keys(RJ_CH_CC_NOTES);
