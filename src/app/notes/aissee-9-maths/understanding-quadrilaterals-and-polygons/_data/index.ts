import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_QP_POLYGONS_NOTE } from "./polygons";
import { AIS9_QP_KINDS_NOTE } from "./kinds";

export { AIS9_MAQUADRILATERALS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/understanding-quadrilaterals-and-polygons/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-qp-` here and `ais9qp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/understanding-quadrilaterals-and-polygons.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MAQUADRILATERALS_NOTES: Record<string, SubtopicNote> = {
  "ais9-qp-polygons": AIS9_QP_POLYGONS_NOTE,
  "ais9-qp-kinds": AIS9_QP_KINDS_NOTE,
};

export const AIS9_MAQUADRILATERALS_SLUGS = Object.keys(AIS9_MAQUADRILATERALS_NOTES);
