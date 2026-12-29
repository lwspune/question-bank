import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_SC_BANDS_NOTE } from "./bands";
import { KEP_SC_JUNCTION_NOTE } from "./junction";
import { KEP_SC_RECTIFIER_NOTE } from "./rectifier";

export { KEP_SC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/semiconductor-electronics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-sc-` here and `kepsc-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_SC_NOTES: Record<string, SubtopicNote> = {
  "kep-sc-bands": KEP_SC_BANDS_NOTE,
  "kep-sc-junction": KEP_SC_JUNCTION_NOTE,
  "kep-sc-rectifier": KEP_SC_RECTIFIER_NOTE,
};

export const KEP_SC_SLUGS = Object.keys(KEP_SC_NOTES);
