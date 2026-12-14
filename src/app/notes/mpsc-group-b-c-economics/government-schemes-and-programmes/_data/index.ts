import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_GS_WELFARE_NOTE } from "./welfare";
import { MPSCG_GS_RURAL_NOTE } from "./rural";

export { MPSCG_GOVERNMENT_SCHEMES_AND_PROGRAMMES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-economics/government-schemes-and-programmes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-gs-` here and `mpscggs-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/government-schemes-and-programmes.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_GOVERNMENT_SCHEMES_AND_PROGRAMMES_NOTES: Record<string, SubtopicNote> = {
  "mpscg-gs-welfare": MPSCG_GS_WELFARE_NOTE,
  "mpscg-gs-rural": MPSCG_GS_RURAL_NOTE,
};

export const MPSCG_GOVERNMENT_SCHEMES_AND_PROGRAMMES_SLUGS = Object.keys(MPSCG_GOVERNMENT_SCHEMES_AND_PROGRAMMES_NOTES);
