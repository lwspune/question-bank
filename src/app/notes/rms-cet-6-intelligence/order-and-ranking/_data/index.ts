import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_OR_WORDS_NOTE } from "./words";
import { RMS6_OR_RANKING_NOTE } from "./ranking";

export { RMS6_ORDER_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/order-and-ranking/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-or-` here and `rms6or-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/order-and-ranking.ts). Order matches `subtopicOrder`.
 */
export const RMS6_ORDER_NOTES: Record<string, SubtopicNote> = {
  "rms6-or-words": RMS6_OR_WORDS_NOTE,
  "rms6-or-ranking": RMS6_OR_RANKING_NOTE,
};

export const RMS6_ORDER_SLUGS = Object.keys(RMS6_ORDER_NOTES);
