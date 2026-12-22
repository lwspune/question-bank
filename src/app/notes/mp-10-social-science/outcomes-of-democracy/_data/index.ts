import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_OD_ASSESS_NOTE } from "./assess";
import { MT_SS_OD_ACCOUNTABLE_NOTE } from "./accountable";
import { MT_SS_OD_INEQUALITY_NOTE } from "./inequality";
import { MT_SS_OD_DIGNITY_NOTE } from "./dignity";

export { MT_SS_OD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/outcomes-of-democracy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-od-` here and `mtxod-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_OD_NOTES: Record<string, SubtopicNote> = {
  "mtx-od-assess": MT_SS_OD_ASSESS_NOTE,
  "mtx-od-accountable": MT_SS_OD_ACCOUNTABLE_NOTE,
  "mtx-od-inequality": MT_SS_OD_INEQUALITY_NOTE,
  "mtx-od-dignity": MT_SS_OD_DIGNITY_NOTE,
};

export const MT_SS_OD_SLUGS = Object.keys(MT_SS_OD_NOTES);
