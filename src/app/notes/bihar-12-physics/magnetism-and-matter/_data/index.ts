import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_MM_MAGNET_NOTE } from "./magnet";
import { BH_PH_MM_MAGNETISATION_NOTE } from "./magnetisation";
import { BH_PH_MM_MATERIALS_NOTE } from "./materials";

export { BH_PH_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/magnetism-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-mm-` here and `bhpmm-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_MM_NOTES: Record<string, SubtopicNote> = {
  "bhp-mm-magnet": BH_PH_MM_MAGNET_NOTE,
  "bhp-mm-magnetisation": BH_PH_MM_MAGNETISATION_NOTE,
  "bhp-mm-materials": BH_PH_MM_MATERIALS_NOTE,
};

export const BH_PH_MM_SLUGS = Object.keys(BH_PH_MM_NOTES);
