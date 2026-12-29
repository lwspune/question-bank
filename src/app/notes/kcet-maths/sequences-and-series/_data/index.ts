import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_SS_GP_NOTE } from "./gp";
import { KCM_SS_AP_NOTE } from "./ap";

export { KCM_SS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/sequences-and-series/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-ss-` here and `kcmss-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_SS_NOTES: Record<string, SubtopicNote> = {
  "kcm-ss-gp": KCM_SS_GP_NOTE,
  "kcm-ss-ap": KCM_SS_AP_NOTE,
};

export const KCM_SS_SLUGS = Object.keys(KCM_SS_NOTES);
