import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GE_CG_PLANE_NOTE } from "./plane";
import { SSC_GE_CG_QUADRANTS_NOTE } from "./quadrants";
import { SSC_GE_CG_DISTANCE_NOTE } from "./distance";
import { SSC_GE_CG_SECTION_NOTE } from "./section";
import { SSC_GE_CG_SLOPE_NOTE } from "./slope";

export { SSC_GE_CG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geometry/co-ordinate-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssg-cg-` here and `ssgcg-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GE_CG_NOTES: Record<string, SubtopicNote> = {
  "ssg-cg-plane": SSC_GE_CG_PLANE_NOTE,
  "ssg-cg-quadrants": SSC_GE_CG_QUADRANTS_NOTE,
  "ssg-cg-distance": SSC_GE_CG_DISTANCE_NOTE,
  "ssg-cg-section": SSC_GE_CG_SECTION_NOTE,
  "ssg-cg-slope": SSC_GE_CG_SLOPE_NOTE,
};

export const SSC_GE_CG_SLUGS = Object.keys(SSC_GE_CG_NOTES);
