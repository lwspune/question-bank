import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_RO_MIRROR_NOTE } from "./mirror";
import { MP_PH_RO_REFRACTION_NOTE } from "./refraction";
import { MP_PH_RO_LENS_NOTE } from "./lens";
import { MP_PH_RO_PRISM_NOTE } from "./prism";
import { MP_PH_RO_INSTRUMENTS_NOTE } from "./instruments";

export { MP_PH_RO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/ray-optics-and-optical-instruments/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-ro-` here and `mppro-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_RO_NOTES: Record<string, SubtopicNote> = {
  "mpp-ro-mirror": MP_PH_RO_MIRROR_NOTE,
  "mpp-ro-refraction": MP_PH_RO_REFRACTION_NOTE,
  "mpp-ro-lens": MP_PH_RO_LENS_NOTE,
  "mpp-ro-prism": MP_PH_RO_PRISM_NOTE,
  "mpp-ro-instruments": MP_PH_RO_INSTRUMENTS_NOTE,
};

export const MP_PH_RO_SLUGS = Object.keys(MP_PH_RO_NOTES);
