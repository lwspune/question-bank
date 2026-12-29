import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_AT_BOHR_NOTE } from "./bohr";
import { KEP_AT_SPECTRUM_NOTE } from "./spectrum";

export { KEP_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/atoms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-at-` here and `kepat-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_AT_NOTES: Record<string, SubtopicNote> = {
  "kep-at-bohr": KEP_AT_BOHR_NOTE,
  "kep-at-spectrum": KEP_AT_SPECTRUM_NOTE,
};

export const KEP_AT_SLUGS = Object.keys(KEP_AT_NOTES);
