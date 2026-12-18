import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_EW_DISPLACEMENT_NOTE } from "./displacement";
import { UP_PH_EW_WAVES_NOTE } from "./waves";
import { UP_PH_EW_SPECTRUM_NOTE } from "./spectrum";

export { UP_PH_EW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/electromagnetic-waves/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-ew-` here and `uppew-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_EW_NOTES: Record<string, SubtopicNote> = {
  "upp-ew-displacement": UP_PH_EW_DISPLACEMENT_NOTE,
  "upp-ew-waves": UP_PH_EW_WAVES_NOTE,
  "upp-ew-spectrum": UP_PH_EW_SPECTRUM_NOTE,
};

export const UP_PH_EW_SLUGS = Object.keys(UP_PH_EW_NOTES);
