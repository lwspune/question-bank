import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_FL_PRESSURE_NOTE } from "./pressure";
import { BITP_FL_SURFACE_NOTE } from "./surface";

export { BITP_FL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/fluids/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-fl-` here, `bitpfl-` on concepts.
 */
export const BITP_FL_NOTES: Record<string, SubtopicNote> = {
  "bitp-fl-pressure": BITP_FL_PRESSURE_NOTE,
  "bitp-fl-surface": BITP_FL_SURFACE_NOTE,
};

export const BITP_FL_SLUGS = Object.keys(BITP_FL_NOTES);
