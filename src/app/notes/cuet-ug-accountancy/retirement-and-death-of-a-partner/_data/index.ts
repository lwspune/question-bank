import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_RD_RETIREMENT_NOTE } from "./retirement";
import { CUET_AC_RD_DEATH_NOTE } from "./death";

export { CUET_AC_RD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/retirement-and-death-of-a-partner/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-rd-` here and `cuetard-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/retirement-and-death-of-a-partner.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_RD_NOTES: Record<string, SubtopicNote> = {
  "cueta-rd-retirement": CUET_AC_RD_RETIREMENT_NOTE,
  "cueta-rd-death": CUET_AC_RD_DEATH_NOTE,
};

export const CUET_AC_RD_SLUGS = Object.keys(CUET_AC_RD_NOTES);
