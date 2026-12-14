import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_EN_ENVIRONMENT_NOTE } from "./environment";

export { MPSCG_ENVIRONMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-general-science/environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-en-` here and `mpscgen-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/environment.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_ENVIRONMENT_NOTES: Record<string, SubtopicNote> = {
  "mpscg-en-environment": MPSCG_EN_ENVIRONMENT_NOTE,
};

export const MPSCG_ENVIRONMENT_SLUGS = Object.keys(MPSCG_ENVIRONMENT_NOTES);
