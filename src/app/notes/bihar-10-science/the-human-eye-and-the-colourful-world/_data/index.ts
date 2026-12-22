import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_EY_EYE_NOTE } from "./eye";
import { BT_SC_EY_DEFECTS_NOTE } from "./defects";
import { BT_SC_EY_DISPERSION_NOTE } from "./dispersion";
import { BT_SC_EY_ATMOSPHERIC_NOTE } from "./atmospheric";
import { BT_SC_EY_SCATTERING_NOTE } from "./scattering";

export { BT_SC_EY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/the-human-eye-and-the-colourful-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-ey-` here and `btsey-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_EY_NOTES: Record<string, SubtopicNote> = {
  "bts-ey-eye": BT_SC_EY_EYE_NOTE,
  "bts-ey-defects": BT_SC_EY_DEFECTS_NOTE,
  "bts-ey-dispersion": BT_SC_EY_DISPERSION_NOTE,
  "bts-ey-atmospheric": BT_SC_EY_ATMOSPHERIC_NOTE,
  "bts-ey-scattering": BT_SC_EY_SCATTERING_NOTE,
};

export const BT_SC_EY_SLUGS = Object.keys(BT_SC_EY_NOTES);
