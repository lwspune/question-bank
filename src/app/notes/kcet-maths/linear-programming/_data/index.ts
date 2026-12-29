import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_LP_FORMING_NOTE } from "./forming";
import { KCM_LP_OPTIMUM_NOTE } from "./optimum";

export { KCM_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/linear-programming/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-lp-` here and `kcmlp-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_LP_NOTES: Record<string, SubtopicNote> = {
  "kcm-lp-forming": KCM_LP_FORMING_NOTE,
  "kcm-lp-optimum": KCM_LP_OPTIMUM_NOTE,
};

export const KCM_LP_SLUGS = Object.keys(KCM_LP_NOTES);
