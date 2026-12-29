import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_RO_SURFACE_NOTE } from "./surface";
import { KEP_RO_LENS_NOTE } from "./lens";
import { KEP_RO_PRISM_NOTE } from "./prism";

export { KEP_RO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/ray-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-ro-` here and `kepro-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_RO_NOTES: Record<string, SubtopicNote> = {
  "kep-ro-surface": KEP_RO_SURFACE_NOTE,
  "kep-ro-lens": KEP_RO_LENS_NOTE,
  "kep-ro-prism": KEP_RO_PRISM_NOTE,
};

export const KEP_RO_SLUGS = Object.keys(KEP_RO_NOTES);
