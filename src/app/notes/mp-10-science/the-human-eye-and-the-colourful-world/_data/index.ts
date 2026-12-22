import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_EY_EYE_NOTE } from "./eye";
import { MT_SC_EY_DEFECTS_NOTE } from "./defects";
import { MT_SC_EY_DISPERSION_NOTE } from "./dispersion";
import { MT_SC_EY_ATMOSPHERIC_NOTE } from "./atmospheric";
import { MT_SC_EY_SCATTERING_NOTE } from "./scattering";

export { MT_SC_EY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/the-human-eye-and-the-colourful-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-ey-` here and `mtsey-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_EY_NOTES: Record<string, SubtopicNote> = {
  "mts-ey-eye": MT_SC_EY_EYE_NOTE,
  "mts-ey-defects": MT_SC_EY_DEFECTS_NOTE,
  "mts-ey-dispersion": MT_SC_EY_DISPERSION_NOTE,
  "mts-ey-atmospheric": MT_SC_EY_ATMOSPHERIC_NOTE,
  "mts-ey-scattering": MT_SC_EY_SCATTERING_NOTE,
};

export const MT_SC_EY_SLUGS = Object.keys(MT_SC_EY_NOTES);
