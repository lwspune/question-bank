import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_AD_REACTIONS_NOTE } from "./reactions";

export { BITC_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/aldehydes-ketones-acids/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-ad-` here, `bitcad-` on concepts.
 */
export const BITC_AD_NOTES: Record<string, SubtopicNote> = {
  "bitc-ad-reactions": BITC_AD_REACTIONS_NOTE,
};

export const BITC_AD_SLUGS = Object.keys(BITC_AD_NOTES);
