import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_RO_MIRRORS_NOTE } from "./mirrors";
import { UP_PH_RO_REFRACTION_NOTE } from "./refraction";
import { UP_PH_RO_LENSES_NOTE } from "./lenses";
import { UP_PH_RO_PRISM_NOTE } from "./prism";
import { UP_PH_RO_INSTRUMENTS_NOTE } from "./instruments";

export { UP_PH_RO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/ray-optics-and-optical-instruments/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-ro-` here and `uppro-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_RO_NOTES: Record<string, SubtopicNote> = {
  "upp-ro-mirrors": UP_PH_RO_MIRRORS_NOTE,
  "upp-ro-refraction": UP_PH_RO_REFRACTION_NOTE,
  "upp-ro-lenses": UP_PH_RO_LENSES_NOTE,
  "upp-ro-prism": UP_PH_RO_PRISM_NOTE,
  "upp-ro-instruments": UP_PH_RO_INSTRUMENTS_NOTE,
};

export const UP_PH_RO_SLUGS = Object.keys(UP_PH_RO_NOTES);
