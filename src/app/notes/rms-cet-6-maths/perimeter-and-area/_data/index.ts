import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_PA_AREA_NOTE } from "./area";

export { RMS6_AREA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/perimeter-and-area/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-pa-` here and `rms6pa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/perimeter-and-area.ts). Order matches `subtopicOrder`.
 */
export const RMS6_AREA_NOTES: Record<string, SubtopicNote> = {
  "rms6-pa-area": RMS6_PA_AREA_NOTE,
};

export const RMS6_AREA_SLUGS = Object.keys(RMS6_AREA_NOTES);
