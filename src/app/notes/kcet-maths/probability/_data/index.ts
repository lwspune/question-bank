import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_PR_EVENTS_NOTE } from "./events";
import { KCM_PR_CONDITIONAL_NOTE } from "./conditional";
import { KCM_PR_BAYES_NOTE } from "./bayes";

export { KCM_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-pr-` here and `kcmpr-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_PR_NOTES: Record<string, SubtopicNote> = {
  "kcm-pr-events": KCM_PR_EVENTS_NOTE,
  "kcm-pr-conditional": KCM_PR_CONDITIONAL_NOTE,
  "kcm-pr-bayes": KCM_PR_BAYES_NOTE,
};

export const KCM_PR_SLUGS = Object.keys(KCM_PR_NOTES);
