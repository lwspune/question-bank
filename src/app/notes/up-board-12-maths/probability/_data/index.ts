import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_PR_CONDITIONAL_NOTE } from "./conditional";
import { UP_MA_PR_MULTIPLICATION_NOTE } from "./multiplication";
import { UP_MA_PR_INDEPENDENT_NOTE } from "./independent";
import { UP_MA_PR_TOTAL_NOTE } from "./total";
import { UP_MA_PR_BAYES_NOTE } from "./bayes";
import { UP_MA_PR_BINOMIAL_NOTE } from "./binomial";

export { UP_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-pr-` here and `upmpr-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "upm-pr-conditional": UP_MA_PR_CONDITIONAL_NOTE,
  "upm-pr-multiplication": UP_MA_PR_MULTIPLICATION_NOTE,
  "upm-pr-independent": UP_MA_PR_INDEPENDENT_NOTE,
  "upm-pr-total": UP_MA_PR_TOTAL_NOTE,
  "upm-pr-bayes": UP_MA_PR_BAYES_NOTE,
  "upm-pr-binomial": UP_MA_PR_BINOMIAL_NOTE,
};

export const UP_MA_PR_SLUGS = Object.keys(UP_MA_PR_NOTES);
