import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_EY_EYE_NOTE } from "./eye";
import { UT_SC_EY_DEFECTS_NOTE } from "./defects";
import { UT_SC_EY_PRISM_NOTE } from "./prism";
import { UT_SC_EY_DISPERSION_NOTE } from "./dispersion";
import { UT_SC_EY_ATMOSPHERIC_NOTE } from "./atmospheric";
import { UT_SC_EY_SCATTERING_NOTE } from "./scattering";

export { UT_SC_EY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/the-human-eye-and-the-colourful-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-ey-` here and `utsey-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_EY_NOTES: Record<string, SubtopicNote> = {
  "uts-ey-eye": UT_SC_EY_EYE_NOTE,
  "uts-ey-defects": UT_SC_EY_DEFECTS_NOTE,
  "uts-ey-prism": UT_SC_EY_PRISM_NOTE,
  "uts-ey-dispersion": UT_SC_EY_DISPERSION_NOTE,
  "uts-ey-atmospheric": UT_SC_EY_ATMOSPHERIC_NOTE,
  "uts-ey-scattering": UT_SC_EY_SCATTERING_NOTE,
};

export const UT_SC_EY_SLUGS = Object.keys(UT_SC_EY_NOTES);
