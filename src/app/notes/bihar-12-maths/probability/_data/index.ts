import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_PR_CONDITIONAL_NOTE } from "./conditional";
import { BH_MA_PR_MULTIPLICATION_NOTE } from "./multiplication";
import { BH_MA_PR_INDEPENDENT_NOTE } from "./independent";
import { BH_MA_PR_RANDOM_NOTE } from "./random";
import { BH_MA_PR_BINOMIAL_NOTE } from "./binomial";

export { BH_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-pr-` here and `bhmpr-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "bhm-pr-conditional": BH_MA_PR_CONDITIONAL_NOTE,
  "bhm-pr-multiplication": BH_MA_PR_MULTIPLICATION_NOTE,
  "bhm-pr-independent": BH_MA_PR_INDEPENDENT_NOTE,
  "bhm-pr-random": BH_MA_PR_RANDOM_NOTE,
  "bhm-pr-binomial": BH_MA_PR_BINOMIAL_NOTE,
};

export const BH_MA_PR_SLUGS = Object.keys(BH_MA_PR_NOTES);
