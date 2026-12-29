import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_TI_ANGLES_NOTE } from "./angles";
import { KCM_TI_IDENTITIES_NOTE } from "./identities";

export { KCM_TI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/trigonometric-identities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-ti-` here and `kcmti-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_TI_NOTES: Record<string, SubtopicNote> = {
  "kcm-ti-angles": KCM_TI_ANGLES_NOTE,
  "kcm-ti-identities": KCM_TI_IDENTITIES_NOTE,
};

export const KCM_TI_SLUGS = Object.keys(KCM_TI_NOTES);
