import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_MM_BARMAGNET_NOTE } from "./barmagnet";
import { UP_PH_MM_MATERIALS_NOTE } from "./materials";

export { UP_PH_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/magnetism-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-mm-` here and `uppmm-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_MM_NOTES: Record<string, SubtopicNote> = {
  "upp-mm-barmagnet": UP_PH_MM_BARMAGNET_NOTE,
  "upp-mm-materials": UP_PH_MM_MATERIALS_NOTE,
};

export const UP_PH_MM_SLUGS = Object.keys(UP_PH_MM_NOTES);
