import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RPF_UNFOLD_NOTE } from "./unfold";

export { CHSL_PAPER_FOLDING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/paper-folding/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rpf-` here and `chslrpf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/paper-folding.ts). Order matches `subtopicOrder`.
 */
export const CHSL_PAPER_FOLDING_NOTES: Record<string, SubtopicNote> = {
  "chsl-rpf-unfold": CHSL_RPF_UNFOLD_NOTE,
};

export const CHSL_PAPER_FOLDING_SLUGS = Object.keys(CHSL_PAPER_FOLDING_NOTES);
