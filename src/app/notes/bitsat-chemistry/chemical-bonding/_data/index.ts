import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_CB_SHAPE_NOTE } from "./shape";
import { BITC_CB_MO_NOTE } from "./mo";

export { BITC_CB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/chemical-bonding/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-cb-` here, `bitccb-` on concepts.
 */
export const BITC_CB_NOTES: Record<string, SubtopicNote> = {
  "bitc-cb-shape": BITC_CB_SHAPE_NOTE,
  "bitc-cb-mo": BITC_CB_MO_NOTE,
};

export const BITC_CB_SLUGS = Object.keys(BITC_CB_NOTES);
