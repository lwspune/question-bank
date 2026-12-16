import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_FD_FRACTIONS_NOTE } from "./fractions";
import { AIS6_FD_COMPARE_NOTE } from "./compare";
import { AIS6_FD_OPERATIONS_NOTE } from "./operations";
import { AIS6_FD_DECIMALS_NOTE } from "./decimals";
import { AIS6_FD_CALCULATION_NOTE } from "./calculation";

export { AIS6_FRACTIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/fractions-and-decimals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-fd-` here and `ais6fd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/fractions-and-decimals.ts). Order matches `subtopicOrder`.
 */
export const AIS6_FRACTIONS_NOTES: Record<string, SubtopicNote> = {
  "ais6-fd-fractions": AIS6_FD_FRACTIONS_NOTE,
  "ais6-fd-compare": AIS6_FD_COMPARE_NOTE,
  "ais6-fd-operations": AIS6_FD_OPERATIONS_NOTE,
  "ais6-fd-decimals": AIS6_FD_DECIMALS_NOTE,
  "ais6-fd-calculation": AIS6_FD_CALCULATION_NOTE,
};

export const AIS6_FRACTIONS_SLUGS = Object.keys(AIS6_FRACTIONS_NOTES);
