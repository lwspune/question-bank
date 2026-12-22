import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_HME_KINGDOMS_NOTE } from "./kingdoms";
import { CHSL_HME_SULTANATE_NOTE } from "./sultanate";
import { CHSL_HME_MUGHALS_NOTE } from "./mughals";
import { CHSL_HME_CULTURE_NOTE } from "./culture";

export { CHSL_MEDIEVAL_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-history/medieval-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-hme-` here and `chslhme-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/medieval-india.ts). Order matches `subtopicOrder`.
 */
export const CHSL_MEDIEVAL_INDIA_NOTES: Record<string, SubtopicNote> = {
  "chsl-hme-kingdoms": CHSL_HME_KINGDOMS_NOTE,
  "chsl-hme-sultanate": CHSL_HME_SULTANATE_NOTE,
  "chsl-hme-mughals": CHSL_HME_MUGHALS_NOTE,
  "chsl-hme-culture": CHSL_HME_CULTURE_NOTE,
};

export const CHSL_MEDIEVAL_INDIA_SLUGS = Object.keys(CHSL_MEDIEVAL_INDIA_NOTES);
