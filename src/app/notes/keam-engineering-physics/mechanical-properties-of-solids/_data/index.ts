import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_SO_YOUNG_NOTE } from "./young";
import { KEP_SO_BULK_NOTE } from "./bulk";

export { KEP_SO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/mechanical-properties-of-solids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-so-` here and `kepso-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_SO_NOTES: Record<string, SubtopicNote> = {
  "kep-so-young": KEP_SO_YOUNG_NOTE,
  "kep-so-bulk": KEP_SO_BULK_NOTE,
};

export const KEP_SO_SLUGS = Object.keys(KEP_SO_NOTES);
