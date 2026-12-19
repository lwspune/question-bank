import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_RO_MIRROR_NOTE } from "./mirror";
import { BH_PH_RO_REFRACTION_NOTE } from "./refraction";
import { BH_PH_RO_LENS_NOTE } from "./lens";
import { BH_PH_RO_PRISM_NOTE } from "./prism";
import { BH_PH_RO_INSTRUMENTS_NOTE } from "./instruments";

export { BH_PH_RO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/ray-optics-and-optical-instruments/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-ro-` here and `bhpro-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_RO_NOTES: Record<string, SubtopicNote> = {
  "bhp-ro-mirror": BH_PH_RO_MIRROR_NOTE,
  "bhp-ro-refraction": BH_PH_RO_REFRACTION_NOTE,
  "bhp-ro-lens": BH_PH_RO_LENS_NOTE,
  "bhp-ro-prism": BH_PH_RO_PRISM_NOTE,
  "bhp-ro-instruments": BH_PH_RO_INSTRUMENTS_NOTE,
};

export const BH_PH_RO_SLUGS = Object.keys(BH_PH_RO_NOTES);
