import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_SL_SLOPE_NOTE } from "./slope";

export { KCM_SL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/straight-lines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-sl-` here and `kcmsl-` on concept slugs.
 *
 * 1 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_SL_NOTES: Record<string, SubtopicNote> = {
  "kcm-sl-slope": KCM_SL_SLOPE_NOTE,
};

export const KCM_SL_SLUGS = Object.keys(KCM_SL_NOTES);
