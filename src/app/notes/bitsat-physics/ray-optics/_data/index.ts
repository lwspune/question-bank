import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_RY_LENSES_NOTE } from "./lenses";
import { BITP_RY_REFRACTION_NOTE } from "./refraction";

export { BITP_RY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/ray-optics/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-ry-` here, `bitpry-` on concepts.
 */
export const BITP_RY_NOTES: Record<string, SubtopicNote> = {
  "bitp-ry-lenses": BITP_RY_LENSES_NOTE,
  "bitp-ry-refraction": BITP_RY_REFRACTION_NOTE,
};

export const BITP_RY_SLUGS = Object.keys(BITP_RY_NOTES);
