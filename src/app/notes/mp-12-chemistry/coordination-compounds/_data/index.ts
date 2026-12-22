import type { SubtopicNote } from "@/app/notes/_types";
import { MP_CH_CC_WERNER_NOTE } from "./werner";
import { MP_CH_CC_TERMS_NOTE } from "./terms";
import { MP_CH_CC_NAMING_NOTE } from "./naming";
import { MP_CH_CC_ISOMERS_NOTE } from "./isomers";
import { MP_CH_CC_VBT_NOTE } from "./vbt";
import { MP_CH_CC_CARBONYLS_NOTE } from "./carbonyls";
import { MP_CH_CC_USES_NOTE } from "./uses";

export { MP_CH_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-chemistry/coordination-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpc-cc-` here and `mpccc-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_CH_CC_NOTES: Record<string, SubtopicNote> = {
  "mpc-cc-werner": MP_CH_CC_WERNER_NOTE,
  "mpc-cc-terms": MP_CH_CC_TERMS_NOTE,
  "mpc-cc-naming": MP_CH_CC_NAMING_NOTE,
  "mpc-cc-isomers": MP_CH_CC_ISOMERS_NOTE,
  "mpc-cc-vbt": MP_CH_CC_VBT_NOTE,
  "mpc-cc-carbonyls": MP_CH_CC_CARBONYLS_NOTE,
  "mpc-cc-uses": MP_CH_CC_USES_NOTE,
};

export const MP_CH_CC_SLUGS = Object.keys(MP_CH_CC_NOTES);
