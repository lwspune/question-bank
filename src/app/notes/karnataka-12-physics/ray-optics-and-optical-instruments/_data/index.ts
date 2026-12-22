import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_RO_MIRROR_NOTE } from "./mirror";
import { KA_PH_RO_REFRACTION_NOTE } from "./refraction";
import { KA_PH_RO_LENS_NOTE } from "./lens";
import { KA_PH_RO_PRISM_NOTE } from "./prism";
import { KA_PH_RO_INSTRUMENTS_NOTE } from "./instruments";

export { KA_PH_RO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/ray-optics-and-optical-instruments/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-ro-` here and `kapro-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_RO_NOTES: Record<string, SubtopicNote> = {
  "kap-ro-mirror": KA_PH_RO_MIRROR_NOTE,
  "kap-ro-refraction": KA_PH_RO_REFRACTION_NOTE,
  "kap-ro-lens": KA_PH_RO_LENS_NOTE,
  "kap-ro-prism": KA_PH_RO_PRISM_NOTE,
  "kap-ro-instruments": KA_PH_RO_INSTRUMENTS_NOTE,
};

export const KA_PH_RO_SLUGS = Object.keys(KA_PH_RO_NOTES);
