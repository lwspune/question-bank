import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_RO_MIRROR_NOTE } from "./mirror";
import { RJ_PH_RO_REFRACTION_NOTE } from "./refraction";
import { RJ_PH_RO_LENS_NOTE } from "./lens";
import { RJ_PH_RO_PRISM_NOTE } from "./prism";
import { RJ_PH_RO_INSTRUMENTS_NOTE } from "./instruments";
import { RJ_PH_RO_SCATTERING_NOTE } from "./scattering";

export { RJ_PH_RO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/ray-optics-and-optical-instruments/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-ro-` here and `rjpro-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_RO_NOTES: Record<string, SubtopicNote> = {
  "rjp-ro-mirror": RJ_PH_RO_MIRROR_NOTE,
  "rjp-ro-refraction": RJ_PH_RO_REFRACTION_NOTE,
  "rjp-ro-lens": RJ_PH_RO_LENS_NOTE,
  "rjp-ro-prism": RJ_PH_RO_PRISM_NOTE,
  "rjp-ro-instruments": RJ_PH_RO_INSTRUMENTS_NOTE,
  "rjp-ro-scattering": RJ_PH_RO_SCATTERING_NOTE,
};

export const RJ_PH_RO_SLUGS = Object.keys(RJ_PH_RO_NOTES);
