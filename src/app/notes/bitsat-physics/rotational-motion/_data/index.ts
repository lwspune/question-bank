import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_RO_OMEGA_NOTE } from "./omega";
import { BITP_RO_INERTIA_NOTE } from "./inertia";

export { BITP_RO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/rotational-motion/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-ro-` here, `bitpro-` on concepts.
 */
export const BITP_RO_NOTES: Record<string, SubtopicNote> = {
  "bitp-ro-omega": BITP_RO_OMEGA_NOTE,
  "bitp-ro-inertia": BITP_RO_INERTIA_NOTE,
};

export const BITP_RO_SLUGS = Object.keys(BITP_RO_NOTES);
