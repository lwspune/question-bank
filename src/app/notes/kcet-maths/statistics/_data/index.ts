import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_ST_SPREAD_NOTE } from "./spread";

export { KCM_ST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-st-` here and `kcmst-` on concept slugs.
 *
 * 1 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_ST_NOTES: Record<string, SubtopicNote> = {
  "kcm-st-spread": KCM_ST_SPREAD_NOTE,
};

export const KCM_ST_SLUGS = Object.keys(KCM_ST_NOTES);
