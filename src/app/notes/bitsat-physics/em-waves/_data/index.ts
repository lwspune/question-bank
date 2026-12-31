import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_EW_EM_NOTE } from "./em";

export { BITP_EW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/em-waves/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-ew-` here, `bitpew-` on concepts.
 */
export const BITP_EW_NOTES: Record<string, SubtopicNote> = {
  "bitp-ew-em": BITP_EW_EM_NOTE,
};

export const BITP_EW_SLUGS = Object.keys(BITP_EW_NOTES);
