import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_VR_VERBAL_NOTE } from "./verbal";

export { MPSCG_VERBAL_REASONING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-reasoning/verbal-reasoning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-vr-` here and `mpscgvr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/verbal-reasoning.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_VERBAL_REASONING_NOTES: Record<string, SubtopicNote> = {
  "mpscg-vr-verbal": MPSCG_VR_VERBAL_NOTE,
};

export const MPSCG_VERBAL_REASONING_SLUGS = Object.keys(MPSCG_VERBAL_REASONING_NOTES);
