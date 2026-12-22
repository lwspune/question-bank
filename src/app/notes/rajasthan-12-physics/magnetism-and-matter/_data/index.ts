import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_MM_MAGNET_NOTE } from "./magnet";
import { RJ_PH_MM_GAUSS_NOTE } from "./gauss";
import { RJ_PH_MM_INTENSITY_NOTE } from "./intensity";
import { RJ_PH_MM_MATERIALS_NOTE } from "./materials";

export { RJ_PH_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/magnetism-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-mm-` here and `rjpmm-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_MM_NOTES: Record<string, SubtopicNote> = {
  "rjp-mm-magnet": RJ_PH_MM_MAGNET_NOTE,
  "rjp-mm-gauss": RJ_PH_MM_GAUSS_NOTE,
  "rjp-mm-intensity": RJ_PH_MM_INTENSITY_NOTE,
  "rjp-mm-materials": RJ_PH_MM_MATERIALS_NOTE,
};

export const RJ_PH_MM_SLUGS = Object.keys(RJ_PH_MM_NOTES);
