import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GY_FV_PLANNING_NOTE } from "./planning";
import { SSC_GY_FV_QUESTIONNAIRE_NOTE } from "./questionnaire";

export { SSC_GY_FV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geography/field-visit/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssy-fv-` here and `ssyfv-` on concept slugs.
 *
 * 2 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GY_FV_NOTES: Record<string, SubtopicNote> = {
  "ssy-fv-planning": SSC_GY_FV_PLANNING_NOTE,
  "ssy-fv-questionnaire": SSC_GY_FV_QUESTIONNAIRE_NOTE,
};

export const SSC_GY_FV_SLUGS = Object.keys(SSC_GY_FV_NOTES);
