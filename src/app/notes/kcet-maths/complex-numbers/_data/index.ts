import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_CN_BASICS_NOTE } from "./basics";

export { KCM_CN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/complex-numbers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-cn-` here and `kcmcn-` on concept slugs.
 *
 * 1 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_CN_NOTES: Record<string, SubtopicNote> = {
  "kcm-cn-basics": KCM_CN_BASICS_NOTE,
};

export const KCM_CN_SLUGS = Object.keys(KCM_CN_NOTES);
