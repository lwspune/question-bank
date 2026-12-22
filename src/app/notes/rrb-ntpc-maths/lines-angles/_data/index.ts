import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_LA_LINES_NOTE } from "./lines";
import { RRB_LA_POLYGONS_NOTE } from "./polygons";

export { RRB_LINES_ANGLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/lines-angles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-la-` here and `rrbla-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/lines-angles.ts). Order matches `subtopicOrder`.
 */
export const RRB_LINES_ANGLES_NOTES: Record<string, SubtopicNote> = {
  "rrb-la-lines": RRB_LA_LINES_NOTE,
  "rrb-la-polygons": RRB_LA_POLYGONS_NOTE,
};

export const RRB_LINES_ANGLES_SLUGS = Object.keys(RRB_LINES_ANGLES_NOTES);
