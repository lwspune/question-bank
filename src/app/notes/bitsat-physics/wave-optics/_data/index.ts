import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_WO_WAVES_NOTE } from "./waves";

export { BITP_WO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/wave-optics/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-wo-` here, `bitpwo-` on concepts.
 */
export const BITP_WO_NOTES: Record<string, SubtopicNote> = {
  "bitp-wo-waves": BITP_WO_WAVES_NOTE,
};

export const BITP_WO_SLUGS = Object.keys(BITP_WO_NOTES);
