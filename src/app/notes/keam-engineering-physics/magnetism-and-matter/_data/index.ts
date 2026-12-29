import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_MM_MAGNET_NOTE } from "./magnet";
import { KEP_MM_MATERIALS_NOTE } from "./materials";

export { KEP_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/magnetism-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-mm-` here and `kepmm-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_MM_NOTES: Record<string, SubtopicNote> = {
  "kep-mm-magnet": KEP_MM_MAGNET_NOTE,
  "kep-mm-materials": KEP_MM_MATERIALS_NOTE,
};

export const KEP_MM_SLUGS = Object.keys(KEP_MM_NOTES);
