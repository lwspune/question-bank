import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_PR_CONDITIONAL_NOTE } from "./conditional";
import { MP_MA_PR_MULTIPLICATION_NOTE } from "./multiplication";
import { MP_MA_PR_INDEPENDENT_NOTE } from "./independent";
import { MP_MA_PR_BAYES_NOTE } from "./bayes";

export { MP_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-pr-` here and `mpmpr-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "mpm-pr-conditional": MP_MA_PR_CONDITIONAL_NOTE,
  "mpm-pr-multiplication": MP_MA_PR_MULTIPLICATION_NOTE,
  "mpm-pr-independent": MP_MA_PR_INDEPENDENT_NOTE,
  "mpm-pr-bayes": MP_MA_PR_BAYES_NOTE,
};

export const MP_MA_PR_SLUGS = Object.keys(MP_MA_PR_NOTES);
