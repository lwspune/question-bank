import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_TD_POINTS_NOTE } from "./points";
import { KCM_TD_LINES_NOTE } from "./lines";
import { KCM_TD_PLANES_NOTE } from "./planes";

export { KCM_TD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/three-dimensional-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-td-` here and `kcmtd-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_TD_NOTES: Record<string, SubtopicNote> = {
  "kcm-td-points": KCM_TD_POINTS_NOTE,
  "kcm-td-lines": KCM_TD_LINES_NOTE,
  "kcm-td-planes": KCM_TD_PLANES_NOTE,
};

export const KCM_TD_SLUGS = Object.keys(KCM_TD_NOTES);
