import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_PT_DEMOCRACY_NOTE } from "./democracy";

export { MPSCG_POLITICAL_THEORY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-polity/political-theory/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-pt-` here and `mpscgpt-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/political-theory.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_POLITICAL_THEORY_NOTES: Record<string, SubtopicNote> = {
  "mpscg-pt-democracy": MPSCG_PT_DEMOCRACY_NOTE,
};

export const MPSCG_POLITICAL_THEORY_SLUGS = Object.keys(MPSCG_POLITICAL_THEORY_NOTES);
