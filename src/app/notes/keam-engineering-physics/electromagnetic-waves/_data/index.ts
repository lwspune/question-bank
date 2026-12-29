import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_EW_NATURE_NOTE } from "./nature";
import { KEP_EW_SPECTRUM_NOTE } from "./spectrum";

export { KEP_EW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/electromagnetic-waves/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-ew-` here and `kepew-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_EW_NOTES: Record<string, SubtopicNote> = {
  "kep-ew-nature": KEP_EW_NATURE_NOTE,
  "kep-ew-spectrum": KEP_EW_SPECTRUM_NOTE,
};

export const KEP_EW_SLUGS = Object.keys(KEP_EW_NOTES);
