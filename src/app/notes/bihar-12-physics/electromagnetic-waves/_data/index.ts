import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_EW_DISPLACEMENT_NOTE } from "./displacement";
import { BH_PH_EW_WAVES_NOTE } from "./waves";
import { BH_PH_EW_SPECTRUM_NOTE } from "./spectrum";

export { BH_PH_EW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/electromagnetic-waves/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-ew-` here and `bhpew-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_EW_NOTES: Record<string, SubtopicNote> = {
  "bhp-ew-displacement": BH_PH_EW_DISPLACEMENT_NOTE,
  "bhp-ew-waves": BH_PH_EW_WAVES_NOTE,
  "bhp-ew-spectrum": BH_PH_EW_SPECTRUM_NOTE,
};

export const BH_PH_EW_SLUGS = Object.keys(BH_PH_EW_NOTES);
