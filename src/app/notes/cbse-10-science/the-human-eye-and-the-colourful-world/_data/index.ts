import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_EY_EYE_NOTE } from "./eye";
import { CT_SC_EY_DEFECTS_NOTE } from "./defects";
import { CT_SC_EY_PRISM_NOTE } from "./prism";
import { CT_SC_EY_DISPERSION_NOTE } from "./dispersion";
import { CT_SC_EY_ATMOSPHERIC_NOTE } from "./atmospheric";
import { CT_SC_EY_SCATTERING_NOTE } from "./scattering";

export { CT_SC_EY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/the-human-eye-and-the-colourful-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-ey-` here and `ctsey-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_EY_NOTES: Record<string, SubtopicNote> = {
  "cts-ey-eye": CT_SC_EY_EYE_NOTE,
  "cts-ey-defects": CT_SC_EY_DEFECTS_NOTE,
  "cts-ey-prism": CT_SC_EY_PRISM_NOTE,
  "cts-ey-dispersion": CT_SC_EY_DISPERSION_NOTE,
  "cts-ey-atmospheric": CT_SC_EY_ATMOSPHERIC_NOTE,
  "cts-ey-scattering": CT_SC_EY_SCATTERING_NOTE,
};

export const CT_SC_EY_SLUGS = Object.keys(CT_SC_EY_NOTES);
