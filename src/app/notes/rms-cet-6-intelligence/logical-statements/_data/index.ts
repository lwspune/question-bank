import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_LS_STATEMENTS_NOTE } from "./statements";

export { RMS6_LOGICAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/logical-statements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-ls-` here and `rms6ls-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/logical-statements.ts). Order matches `subtopicOrder`.
 */
export const RMS6_LOGICAL_NOTES: Record<string, SubtopicNote> = {
  "rms6-ls-statements": RMS6_LS_STATEMENTS_NOTE,
};

export const RMS6_LOGICAL_SLUGS = Object.keys(RMS6_LOGICAL_NOTES);
