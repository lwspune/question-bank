import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_PR_CONDITIONAL_NOTE } from "./conditional";
import { RJ_MA_PR_MULTIPLICATION_NOTE } from "./multiplication";
import { RJ_MA_PR_INDEPENDENT_NOTE } from "./independent";
import { RJ_MA_PR_BAYES_NOTE } from "./bayes";
import { RJ_MA_PR_BINOMIAL_NOTE } from "./binomial";

export { RJ_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-pr-` here and `rjmpr-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "rjm-pr-conditional": RJ_MA_PR_CONDITIONAL_NOTE,
  "rjm-pr-multiplication": RJ_MA_PR_MULTIPLICATION_NOTE,
  "rjm-pr-independent": RJ_MA_PR_INDEPENDENT_NOTE,
  "rjm-pr-bayes": RJ_MA_PR_BAYES_NOTE,
  "rjm-pr-binomial": RJ_MA_PR_BINOMIAL_NOTE,
};

export const RJ_MA_PR_SLUGS = Object.keys(RJ_MA_PR_NOTES);
