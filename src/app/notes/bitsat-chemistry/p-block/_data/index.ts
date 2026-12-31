import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_PB_GROUPS_NOTE } from "./groups";

export { BITC_PB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/p-block/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-pb-` here, `bitcpb-` on concepts.
 */
export const BITC_PB_NOTES: Record<string, SubtopicNote> = {
  "bitc-pb-groups": BITC_PB_GROUPS_NOTE,
};

export const BITC_PB_SLUGS = Object.keys(BITC_PB_NOTES);
