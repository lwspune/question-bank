import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_CC_WERNER_NOTE } from "./werner";
import { BH_CH_CC_DEFINITIONS_NOTE } from "./definitions";
import { BH_CH_CC_NOMENCLATURE_NOTE } from "./nomenclature";
import { BH_CH_CC_ISOMERISM_NOTE } from "./isomerism";
import { BH_CH_CC_BONDING_NOTE } from "./bonding";
import { BH_CH_CC_CARBONYLS_NOTE } from "./carbonyls";

export { BH_CH_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/coordination-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-cc-` here and `bhccc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_CC_NOTES: Record<string, SubtopicNote> = {
  "bhc-cc-werner": BH_CH_CC_WERNER_NOTE,
  "bhc-cc-definitions": BH_CH_CC_DEFINITIONS_NOTE,
  "bhc-cc-nomenclature": BH_CH_CC_NOMENCLATURE_NOTE,
  "bhc-cc-isomerism": BH_CH_CC_ISOMERISM_NOTE,
  "bhc-cc-bonding": BH_CH_CC_BONDING_NOTE,
  "bhc-cc-carbonyls": BH_CH_CC_CARBONYLS_NOTE,
};

export const BH_CH_CC_SLUGS = Object.keys(BH_CH_CC_NOTES);
