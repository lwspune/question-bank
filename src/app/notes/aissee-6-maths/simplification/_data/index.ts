import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_SI_ORDER_NOTE } from "./order";
import { AIS6_SI_SHORTCUTS_NOTE } from "./shortcuts";

export { AIS6_SIMPLIFICATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/simplification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-si-` here and `ais6si-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/simplification.ts). Order matches `subtopicOrder`.
 */
export const AIS6_SIMPLIFICATION_NOTES: Record<string, SubtopicNote> = {
  "ais6-si-order": AIS6_SI_ORDER_NOTE,
  "ais6-si-shortcuts": AIS6_SI_SHORTCUTS_NOTE,
};

export const AIS6_SIMPLIFICATION_SLUGS = Object.keys(AIS6_SIMPLIFICATION_NOTES);
