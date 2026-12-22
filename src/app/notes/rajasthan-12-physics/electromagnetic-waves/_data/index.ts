import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_EW_DISPLACEMENT_NOTE } from "./displacement";
import { RJ_PH_EW_WAVES_NOTE } from "./waves";
import { RJ_PH_EW_SPECTRUM_NOTE } from "./spectrum";

export { RJ_PH_EW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/electromagnetic-waves/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-ew-` here and `rjpew-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_EW_NOTES: Record<string, SubtopicNote> = {
  "rjp-ew-displacement": RJ_PH_EW_DISPLACEMENT_NOTE,
  "rjp-ew-waves": RJ_PH_EW_WAVES_NOTE,
  "rjp-ew-spectrum": RJ_PH_EW_SPECTRUM_NOTE,
};

export const RJ_PH_EW_SLUGS = Object.keys(RJ_PH_EW_NOTES);
