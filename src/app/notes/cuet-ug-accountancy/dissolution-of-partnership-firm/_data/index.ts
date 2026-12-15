import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_DS_MODES_NOTE } from "./modes";
import { CUET_AC_DS_REALISATION_NOTE } from "./realisation";

export { CUET_AC_DS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/dissolution-of-partnership-firm/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-ds-` here and `cuetads-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/dissolution-of-partnership-firm.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_DS_NOTES: Record<string, SubtopicNote> = {
  "cueta-ds-modes": CUET_AC_DS_MODES_NOTE,
  "cueta-ds-realisation": CUET_AC_DS_REALISATION_NOTE,
};

export const CUET_AC_DS_SLUGS = Object.keys(CUET_AC_DS_NOTES);
