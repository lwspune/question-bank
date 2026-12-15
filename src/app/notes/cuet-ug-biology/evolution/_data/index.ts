import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_EV_EVIDENCE_NOTE } from "./evidence";
import { CUET_BI_EV_MECHANISM_NOTE } from "./mechanism";

export { CUET_BI_EV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/evolution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-ev-` here and `cuetbev-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/evolution.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_EV_NOTES: Record<string, SubtopicNote> = {
  "cuetb-ev-evidence": CUET_BI_EV_EVIDENCE_NOTE,
  "cuetb-ev-mechanism": CUET_BI_EV_MECHANISM_NOTE,
};

export const CUET_BI_EV_SLUGS = Object.keys(CUET_BI_EV_NOTES);
