import type { SubtopicNote } from "@/app/notes/_types";
import { KA_CH_CC_POSTULATES_NOTE } from "./postulates";
import { KA_CH_CC_LIGANDS_NOTE } from "./ligands";
import { KA_CH_CC_IUPAC_NOTE } from "./iupac";
import { KA_CH_CC_ISOMERISM_NOTE } from "./isomerism";
import { KA_CH_CC_BONDING_NOTE } from "./bonding";
import { KA_CH_CC_CARBONYLS_NOTE } from "./carbonyls";

export { KA_CH_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-chemistry/coordination-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kac-cc-` here and `kaccc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_CH_CC_NOTES: Record<string, SubtopicNote> = {
  "kac-cc-postulates": KA_CH_CC_POSTULATES_NOTE,
  "kac-cc-ligands": KA_CH_CC_LIGANDS_NOTE,
  "kac-cc-iupac": KA_CH_CC_IUPAC_NOTE,
  "kac-cc-isomerism": KA_CH_CC_ISOMERISM_NOTE,
  "kac-cc-bonding": KA_CH_CC_BONDING_NOTE,
  "kac-cc-carbonyls": KA_CH_CC_CARBONYLS_NOTE,
};

export const KA_CH_CC_SLUGS = Object.keys(KA_CH_CC_NOTES);
