import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_EM_FARM_NOTE } from "./farm";
import { MPSCG_EM_STATE_NOTE } from "./state";

export { MPSCG_ECONOMY_OF_MAHARASHTRA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-economics/economy-of-maharashtra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-em-` here and `mpscgem-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/economy-of-maharashtra.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_ECONOMY_OF_MAHARASHTRA_NOTES: Record<string, SubtopicNote> = {
  "mpscg-em-farm": MPSCG_EM_FARM_NOTE,
  "mpscg-em-state": MPSCG_EM_STATE_NOTE,
};

export const MPSCG_ECONOMY_OF_MAHARASHTRA_SLUGS = Object.keys(MPSCG_ECONOMY_OF_MAHARASHTRA_NOTES);
