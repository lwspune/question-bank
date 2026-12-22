import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_SS_STRATIFICATION_NOTE } from "./stratification";
import { KT_SS_SS_UNTOUCHABILITY_NOTE } from "./untouchability";

export { KT_SS_SS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/social-stratification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-ss-` here and `ktxss-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_SS_NOTES: Record<string, SubtopicNote> = {
  "ktx-ss-stratification": KT_SS_SS_STRATIFICATION_NOTE,
  "ktx-ss-untouchability": KT_SS_SS_UNTOUCHABILITY_NOTE,
};

export const KT_SS_SS_SLUGS = Object.keys(KT_SS_SS_NOTES);
