import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_MU_UNITS_NOTE } from "./units";
import { AIS6_MU_TIMEMONEY_NOTE } from "./timemoney";
import { AIS6_MU_TEMPERATURE_NOTE } from "./temperature";

export { AIS6_MEASUREMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/measurement-and-units/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-mu-` here and `ais6mu-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/measurement-and-units.ts). Order matches `subtopicOrder`.
 */
export const AIS6_MEASUREMENT_NOTES: Record<string, SubtopicNote> = {
  "ais6-mu-units": AIS6_MU_UNITS_NOTE,
  "ais6-mu-timemoney": AIS6_MU_TIMEMONEY_NOTE,
  "ais6-mu-temperature": AIS6_MU_TEMPERATURE_NOTE,
};

export const AIS6_MEASUREMENT_SLUGS = Object.keys(AIS6_MEASUREMENT_NOTES);
