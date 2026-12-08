import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_HG_SHABD_NOTE } from "./shabd";
import { RMS9_HG_VIKARI_NOTE } from "./vikari";
import { RMS9_HG_VAKYA_NOTE } from "./vakya";

export { RMS9_HINDI_GRAMMAR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-hindi/grammar/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-hg-` here and `rms9hg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/hindi-grammar.ts). Order matches `subtopicOrder`.
 */
export const RMS9_HINDI_GRAMMAR_NOTES: Record<string, SubtopicNote> = {
  "rms9-hg-shabd": RMS9_HG_SHABD_NOTE,
  "rms9-hg-vikari": RMS9_HG_VIKARI_NOTE,
  "rms9-hg-vakya": RMS9_HG_VAKYA_NOTE,
};

export const RMS9_HINDI_GRAMMAR_SLUGS = Object.keys(RMS9_HINDI_GRAMMAR_NOTES);
