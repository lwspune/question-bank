import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_UM_DIGITS_NOTE } from "./digits";
import { KEP_UM_FORMULAE_NOTE } from "./formulae";
import { KEP_UM_USE_NOTE } from "./use";

export { KEP_UM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/units-and-measurements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-um-` here and `kepum-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_UM_NOTES: Record<string, SubtopicNote> = {
  "kep-um-digits": KEP_UM_DIGITS_NOTE,
  "kep-um-formulae": KEP_UM_FORMULAE_NOTE,
  "kep-um-use": KEP_UM_USE_NOTE,
};

export const KEP_UM_SLUGS = Object.keys(KEP_UM_NOTES);
