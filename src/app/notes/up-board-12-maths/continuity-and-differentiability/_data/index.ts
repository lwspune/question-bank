import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_CD_CONTINUITY_NOTE } from "./continuity";
import { UP_MA_CD_DIFFERENTIABILITY_NOTE } from "./differentiability";
import { UP_MA_CD_IMPLICIT_NOTE } from "./implicit";
import { UP_MA_CD_EXPLOG_NOTE } from "./explog";
import { UP_MA_CD_LOGARITHMIC_NOTE } from "./logarithmic";
import { UP_MA_CD_PARAMETRIC_NOTE } from "./parametric";
import { UP_MA_CD_SECOND_NOTE } from "./second";

export { UP_MA_CD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/continuity-and-differentiability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-cd-` here and `upmcd-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_CD_NOTES: Record<string, SubtopicNote> = {
  "upm-cd-continuity": UP_MA_CD_CONTINUITY_NOTE,
  "upm-cd-differentiability": UP_MA_CD_DIFFERENTIABILITY_NOTE,
  "upm-cd-implicit": UP_MA_CD_IMPLICIT_NOTE,
  "upm-cd-explog": UP_MA_CD_EXPLOG_NOTE,
  "upm-cd-logarithmic": UP_MA_CD_LOGARITHMIC_NOTE,
  "upm-cd-parametric": UP_MA_CD_PARAMETRIC_NOTE,
  "upm-cd-second": UP_MA_CD_SECOND_NOTE,
};

export const UP_MA_CD_SLUGS = Object.keys(UP_MA_CD_NOTES);
