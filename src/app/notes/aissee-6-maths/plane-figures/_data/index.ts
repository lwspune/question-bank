import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_PF_TRIANGLES_NOTE } from "./triangles";
import { AIS6_PF_CIRCLES_NOTE } from "./circles";
import { AIS6_PF_PATTERNS_NOTE } from "./patterns";

export { AIS6_PLANE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/plane-figures/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-pf-` here and `ais6pf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/plane-figures.ts). Order matches `subtopicOrder`.
 */
export const AIS6_PLANE_NOTES: Record<string, SubtopicNote> = {
  "ais6-pf-triangles": AIS6_PF_TRIANGLES_NOTE,
  "ais6-pf-circles": AIS6_PF_CIRCLES_NOTE,
  "ais6-pf-patterns": AIS6_PF_PATTERNS_NOTE,
};

export const AIS6_PLANE_SLUGS = Object.keys(AIS6_PLANE_NOTES);
