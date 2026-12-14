import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_HD_INFECTIONS_NOTE } from "./infections";
import { MPSCG_HD_VACCINES_NOTE } from "./vaccines";
import { MPSCG_HD_NUTRITION_NOTE } from "./nutrition";

export { MPSCG_HEALTH_AND_DISEASES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-general-science/health-and-diseases/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-hd-` here and `mpscghd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/health-and-diseases.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_HEALTH_AND_DISEASES_NOTES: Record<string, SubtopicNote> = {
  "mpscg-hd-infections": MPSCG_HD_INFECTIONS_NOTE,
  "mpscg-hd-vaccines": MPSCG_HD_VACCINES_NOTE,
  "mpscg-hd-nutrition": MPSCG_HD_NUTRITION_NOTE,
};

export const MPSCG_HEALTH_AND_DISEASES_SLUGS = Object.keys(MPSCG_HEALTH_AND_DISEASES_NOTES);
