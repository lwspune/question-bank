import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_SFI_INSTITUTIONS_NOTE } from "./institutions";

export { RRU_FIRSTS_SYMBOLS_INSTITUTIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-static-gk/firsts-symbols-institutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-sfi-` here and `rrusfi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/firsts-symbols-institutions.ts). Order matches `subtopicOrder`.
 */
export const RRU_FIRSTS_SYMBOLS_INSTITUTIONS_NOTES: Record<string, SubtopicNote> = {
  "rru-sfi-institutions": RRU_SFI_INSTITUTIONS_NOTE,
};

export const RRU_FIRSTS_SYMBOLS_INSTITUTIONS_SLUGS = Object.keys(RRU_FIRSTS_SYMBOLS_INSTITUTIONS_NOTES);
