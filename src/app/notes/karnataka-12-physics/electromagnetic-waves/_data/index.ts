import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_EW_DISPLACEMENT_NOTE } from "./displacement";
import { KA_PH_EW_SPECTRUM_NOTE } from "./spectrum";

export { KA_PH_EW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/electromagnetic-waves/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-ew-` here and `kapew-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_EW_NOTES: Record<string, SubtopicNote> = {
  "kap-ew-displacement": KA_PH_EW_DISPLACEMENT_NOTE,
  "kap-ew-spectrum": KA_PH_EW_SPECTRUM_NOTE,
};

export const KA_PH_EW_SLUGS = Object.keys(KA_PH_EW_NOTES);
