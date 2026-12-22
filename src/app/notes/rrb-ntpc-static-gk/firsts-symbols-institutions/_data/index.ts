import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_SFI_ORGANISATIONS_NOTE } from "./organisations";

export { RRB_FIRSTS_SYMBOLS_INSTITUTIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-static-gk/firsts-symbols-institutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-sfi-` here and `rrbsfi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/firsts-symbols-institutions.ts). Order matches `subtopicOrder`.
 */
export const RRB_FIRSTS_SYMBOLS_INSTITUTIONS_NOTES: Record<string, SubtopicNote> = {
  "rrb-sfi-organisations": RRB_SFI_ORGANISATIONS_NOTE,
};

export const RRB_FIRSTS_SYMBOLS_INSTITUTIONS_SLUGS = Object.keys(RRB_FIRSTS_SYMBOLS_INSTITUTIONS_NOTES);
