import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_SFI_INDIA_NOTE } from "./india";
import { CHSL_SFI_WORLD_NOTE } from "./world";

export { CHSL_FIRSTS_SYMBOLS_INSTITUTIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-static-gk/firsts-symbols-institutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-sfi-` here and `chslsfi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/firsts-symbols-institutions.ts). Order matches `subtopicOrder`.
 */
export const CHSL_FIRSTS_SYMBOLS_INSTITUTIONS_NOTES: Record<string, SubtopicNote> = {
  "chsl-sfi-india": CHSL_SFI_INDIA_NOTE,
  "chsl-sfi-world": CHSL_SFI_WORLD_NOTE,
};

export const CHSL_FIRSTS_SYMBOLS_INSTITUTIONS_SLUGS = Object.keys(CHSL_FIRSTS_SYMBOLS_INSTITUTIONS_NOTES);
