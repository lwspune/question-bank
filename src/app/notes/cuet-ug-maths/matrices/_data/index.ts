import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_MT_MULTIPLICATION_NOTE } from "./multiplication";
import { CUET_MA_MT_IDENTITIES_NOTE } from "./identities";
import { CUET_MA_MT_TRANSPOSE_NOTE } from "./transpose";

export { CUET_MA_MT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/matrices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-mt-` here and `cuetmmt-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/matrices.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_MT_NOTES: Record<string, SubtopicNote> = {
  "cuetm-mt-multiplication": CUET_MA_MT_MULTIPLICATION_NOTE,
  "cuetm-mt-identities": CUET_MA_MT_IDENTITIES_NOTE,
  "cuetm-mt-transpose": CUET_MA_MT_TRANSPOSE_NOTE,
};

export const CUET_MA_MT_SLUGS = Object.keys(CUET_MA_MT_NOTES);
