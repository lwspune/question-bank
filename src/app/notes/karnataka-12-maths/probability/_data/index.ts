import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_PR_CONDITIONAL_NOTE } from "./conditional";
import { KA_MA_PR_MULTIPLICATION_NOTE } from "./multiplication";
import { KA_MA_PR_INDEPENDENT_NOTE } from "./independent";
import { KA_MA_PR_BAYES_NOTE } from "./bayes";

export { KA_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-pr-` here and `kampr-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "kam-pr-conditional": KA_MA_PR_CONDITIONAL_NOTE,
  "kam-pr-multiplication": KA_MA_PR_MULTIPLICATION_NOTE,
  "kam-pr-independent": KA_MA_PR_INDEPENDENT_NOTE,
  "kam-pr-bayes": KA_MA_PR_BAYES_NOTE,
};

export const KA_MA_PR_SLUGS = Object.keys(KA_MA_PR_NOTES);
