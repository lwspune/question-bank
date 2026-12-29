import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_MX_TYPES_NOTE } from "./types";
import { KCM_MX_POWERS_NOTE } from "./powers";
import { KCM_MX_INVERSE_NOTE } from "./inverse";

export { KCM_MX_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/matrices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-mx-` here and `kcmmx-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_MX_NOTES: Record<string, SubtopicNote> = {
  "kcm-mx-types": KCM_MX_TYPES_NOTE,
  "kcm-mx-powers": KCM_MX_POWERS_NOTE,
  "kcm-mx-inverse": KCM_MX_INVERSE_NOTE,
};

export const KCM_MX_SLUGS = Object.keys(KCM_MX_NOTES);
