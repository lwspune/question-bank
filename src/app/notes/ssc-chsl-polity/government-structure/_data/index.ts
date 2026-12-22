import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_PGS_EXECUTIVE_NOTE } from "./executive";
import { CHSL_PGS_COURTS_NOTE } from "./courts";

export { CHSL_GOVERNMENT_STRUCTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-polity/government-structure/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-pgs-` here and `chslpgs-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/government-structure.ts). Order matches `subtopicOrder`.
 */
export const CHSL_GOVERNMENT_STRUCTURE_NOTES: Record<string, SubtopicNote> = {
  "chsl-pgs-executive": CHSL_PGS_EXECUTIVE_NOTE,
  "chsl-pgs-courts": CHSL_PGS_COURTS_NOTE,
};

export const CHSL_GOVERNMENT_STRUCTURE_SLUGS = Object.keys(CHSL_GOVERNMENT_STRUCTURE_NOTES);
