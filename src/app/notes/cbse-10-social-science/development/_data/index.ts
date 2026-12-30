import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_DV_PROMISES_NOTE } from "./promises";
import { CT_SS_DV_GOALS_NOTE } from "./goals";
import { CT_SS_DV_NATIONAL_NOTE } from "./national";
import { CT_SS_DV_COMPARE_NOTE } from "./compare";
import { CT_SS_DV_CRITERIA_NOTE } from "./criteria";
import { CT_SS_DV_FACILITIES_NOTE } from "./facilities";
import { CT_SS_DV_SUSTAINABILITY_NOTE } from "./sustainability";

export { CT_SS_DV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-dv-` here and `ctxdv-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_DV_NOTES: Record<string, SubtopicNote> = {
  "ctx-dv-promises": CT_SS_DV_PROMISES_NOTE,
  "ctx-dv-goals": CT_SS_DV_GOALS_NOTE,
  "ctx-dv-national": CT_SS_DV_NATIONAL_NOTE,
  "ctx-dv-compare": CT_SS_DV_COMPARE_NOTE,
  "ctx-dv-criteria": CT_SS_DV_CRITERIA_NOTE,
  "ctx-dv-facilities": CT_SS_DV_FACILITIES_NOTE,
  "ctx-dv-sustainability": CT_SS_DV_SUSTAINABILITY_NOTE,
};

export const CT_SS_DV_SLUGS = Object.keys(CT_SS_DV_NOTES);
