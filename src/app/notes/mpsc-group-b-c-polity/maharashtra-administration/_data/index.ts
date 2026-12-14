import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_MA_GOVERNMENT_NOTE } from "./government";

export { MPSCG_MAHARASHTRA_ADMINISTRATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-polity/maharashtra-administration/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-ma-` here and `mpscgma-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/maharashtra-administration.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_MAHARASHTRA_ADMINISTRATION_NOTES: Record<string, SubtopicNote> = {
  "mpscg-ma-government": MPSCG_MA_GOVERNMENT_NOTE,
};

export const MPSCG_MAHARASHTRA_ADMINISTRATION_SLUGS = Object.keys(MPSCG_MAHARASHTRA_ADMINISTRATION_NOTES);
