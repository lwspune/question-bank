import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_LC_LIMITS_NOTE } from "./limits";
import { KCM_LC_CONTINUITY_NOTE } from "./continuity";

export { KCM_LC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/limits-and-continuity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-lc-` here and `kcmlc-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_LC_NOTES: Record<string, SubtopicNote> = {
  "kcm-lc-limits": KCM_LC_LIMITS_NOTE,
  "kcm-lc-continuity": KCM_LC_CONTINUITY_NOTE,
};

export const KCM_LC_SLUGS = Object.keys(KCM_LC_NOTES);
