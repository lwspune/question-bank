import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_HA_REACTIONS_NOTE } from "./reactions";

export { BITC_HA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/haloalkanes-haloarenes/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-ha-` here, `bitcha-` on concepts.
 */
export const BITC_HA_NOTES: Record<string, SubtopicNote> = {
  "bitc-ha-reactions": BITC_HA_REACTIONS_NOTE,
};

export const BITC_HA_SLUGS = Object.keys(BITC_HA_NOTES);
