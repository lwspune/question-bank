import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_WE_COLLISIONS_NOTE } from "./collisions";
import { BITP_WE_WORK_NOTE } from "./work";

export { BITP_WE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/work-energy-power/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-we-` here, `bitpwe-` on concepts.
 */
export const BITP_WE_NOTES: Record<string, SubtopicNote> = {
  "bitp-we-collisions": BITP_WE_COLLISIONS_NOTE,
  "bitp-we-work": BITP_WE_WORK_NOTE,
};

export const BITP_WE_SLUGS = Object.keys(BITP_WE_NOTES);
