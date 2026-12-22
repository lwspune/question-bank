import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_EW_DISPLACEMENT_NOTE } from "./displacement";
import { MP_PH_EW_WAVES_NOTE } from "./waves";
import { MP_PH_EW_SPECTRUM_NOTE } from "./spectrum";

export { MP_PH_EW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/electromagnetic-waves/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-ew-` here and `mppew-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_EW_NOTES: Record<string, SubtopicNote> = {
  "mpp-ew-displacement": MP_PH_EW_DISPLACEMENT_NOTE,
  "mpp-ew-waves": MP_PH_EW_WAVES_NOTE,
  "mpp-ew-spectrum": MP_PH_EW_SPECTRUM_NOTE,
};

export const MP_PH_EW_SLUGS = Object.keys(MP_PH_EW_NOTES);
