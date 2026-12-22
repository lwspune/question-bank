import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_LA_POLYGONS_NOTE } from "./polygons";

export { RRU_LINES_ANGLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/lines-angles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-la-` here and `rrula-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/lines-angles.ts). Order matches `subtopicOrder`.
 */
export const RRU_LINES_ANGLES_NOTES: Record<string, SubtopicNote> = {
  "rru-la-polygons": RRU_LA_POLYGONS_NOTE,
};

export const RRU_LINES_ANGLES_SLUGS = Object.keys(RRU_LINES_ANGLES_NOTES);
