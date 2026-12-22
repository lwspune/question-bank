import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_SI_BODMAS_NOTE } from "./bodmas";
import { CHSL_SI_SURDS_NOTE } from "./surds";

export { CHSL_SURDS_INDICES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/surds-indices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-si-` here and `chslsi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/surds-indices.ts). Order matches `subtopicOrder`.
 */
export const CHSL_SURDS_INDICES_NOTES: Record<string, SubtopicNote> = {
  "chsl-si-bodmas": CHSL_SI_BODMAS_NOTE,
  "chsl-si-surds": CHSL_SI_SURDS_NOTE,
};

export const CHSL_SURDS_INDICES_SLUGS = Object.keys(CHSL_SURDS_INDICES_NOTES);
