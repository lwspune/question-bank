import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_OG_ANALYSIS_NOTE } from "./analysis";

export { BITC_OG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/organic-basics/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-og-` here, `bitcog-` on concepts.
 */
export const BITC_OG_NOTES: Record<string, SubtopicNote> = {
  "bitc-og-analysis": BITC_OG_ANALYSIS_NOTE,
};

export const BITC_OG_SLUGS = Object.keys(BITC_OG_NOTES);
