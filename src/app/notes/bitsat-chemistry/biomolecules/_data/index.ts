import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_BI_CARBS_NOTE } from "./carbs";
import { BITC_BI_PROTEINS_NOTE } from "./proteins";

export { BITC_BI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/biomolecules/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-bi-` here, `bitcbi-` on concepts.
 */
export const BITC_BI_NOTES: Record<string, SubtopicNote> = {
  "bitc-bi-carbs": BITC_BI_CARBS_NOTE,
  "bitc-bi-proteins": BITC_BI_PROTEINS_NOTE,
};

export const BITC_BI_SLUGS = Object.keys(BITC_BI_NOTES);
