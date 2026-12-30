import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_OD_ASSESS_NOTE } from "./assess";
import { CT_SS_OD_ACCOUNTABLE_NOTE } from "./accountable";
import { CT_SS_OD_GROWTH_NOTE } from "./growth";
import { CT_SS_OD_INEQUALITY_NOTE } from "./inequality";
import { CT_SS_OD_DIVERSITY_NOTE } from "./diversity";
import { CT_SS_OD_DIGNITY_NOTE } from "./dignity";

export { CT_SS_OD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/outcomes-of-democracy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-od-` here and `ctxod-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_OD_NOTES: Record<string, SubtopicNote> = {
  "ctx-od-assess": CT_SS_OD_ASSESS_NOTE,
  "ctx-od-accountable": CT_SS_OD_ACCOUNTABLE_NOTE,
  "ctx-od-growth": CT_SS_OD_GROWTH_NOTE,
  "ctx-od-inequality": CT_SS_OD_INEQUALITY_NOTE,
  "ctx-od-diversity": CT_SS_OD_DIVERSITY_NOTE,
  "ctx-od-dignity": CT_SS_OD_DIGNITY_NOTE,
};

export const CT_SS_OD_SLUGS = Object.keys(CT_SS_OD_NOTES);
