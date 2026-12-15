import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_CP_RIGHTS_NOTE } from "./rights";
import { CUET_BS_CP_ACT_NOTE } from "./act";

export { CUET_BS_CP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/consumer-protection/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-cp-` here and `cuetscp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/consumer-protection.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_CP_NOTES: Record<string, SubtopicNote> = {
  "cuets-cp-rights": CUET_BS_CP_RIGHTS_NOTE,
  "cuets-cp-act": CUET_BS_CP_ACT_NOTE,
};

export const CUET_BS_CP_SLUGS = Object.keys(CUET_BS_CP_NOTES);
