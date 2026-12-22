import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RST_INFERENCES_NOTE } from "./inferences";
import { CHSL_RST_ACTIONS_NOTE } from "./actions";

export { CHSL_STATEMENTS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/statements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rst-` here and `chslrst-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/statements.ts). Order matches `subtopicOrder`.
 */
export const CHSL_STATEMENTS_NOTES: Record<string, SubtopicNote> = {
  "chsl-rst-inferences": CHSL_RST_INFERENCES_NOTE,
  "chsl-rst-actions": CHSL_RST_ACTIONS_NOTE,
};

export const CHSL_STATEMENTS_SLUGS = Object.keys(CHSL_STATEMENTS_NOTES);
