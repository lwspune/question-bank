import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_LC_FACTS_NOTE } from "./facts";
import { MPSCS_LC_WORDS_NOTE } from "./words";
import { MPSCS_LC_MARATHI_NOTE } from "./marathi";

export { MPSCS_LANGUAGE_COMPREHENSION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-comprehension/language-comprehension/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-lc-` here and `mpscslc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/language-comprehension.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_LANGUAGE_COMPREHENSION_NOTES: Record<string, SubtopicNote> = {
  "mpscs-lc-facts": MPSCS_LC_FACTS_NOTE,
  "mpscs-lc-words": MPSCS_LC_WORDS_NOTE,
  "mpscs-lc-marathi": MPSCS_LC_MARATHI_NOTE,
};

export const MPSCS_LANGUAGE_COMPREHENSION_SLUGS = Object.keys(MPSCS_LANGUAGE_COMPREHENSION_NOTES);
