import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_RO_MIRRORS_NOTE } from "./mirrors";
import { CUET_PH_RO_LENSES_NOTE } from "./lenses";
import { CUET_PH_RO_INSTRUMENTS_NOTE } from "./instruments";

export { CUET_PH_RO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/ray-optics-and-optical-instruments/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-ro-` here and `cuetpro-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/ray-optics-and-optical-instruments.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_RO_NOTES: Record<string, SubtopicNote> = {
  "cuetp-ro-mirrors": CUET_PH_RO_MIRRORS_NOTE,
  "cuetp-ro-lenses": CUET_PH_RO_LENSES_NOTE,
  "cuetp-ro-instruments": CUET_PH_RO_INSTRUMENTS_NOTE,
};

export const CUET_PH_RO_SLUGS = Object.keys(CUET_PH_RO_NOTES);
