import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_CD_CONTINUITY_NOTE } from "./continuity";
import { RJ_MA_CD_CHAIN_NOTE } from "./chain";
import { RJ_MA_CD_IMPLICIT_NOTE } from "./implicit";
import { RJ_MA_CD_EXPLOG_NOTE } from "./explog";
import { RJ_MA_CD_PARAMETRIC_NOTE } from "./parametric";
import { RJ_MA_CD_SECOND_NOTE } from "./second";

export { RJ_MA_CD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/continuity-and-differentiability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-cd-` here and `rjmcd-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_CD_NOTES: Record<string, SubtopicNote> = {
  "rjm-cd-continuity": RJ_MA_CD_CONTINUITY_NOTE,
  "rjm-cd-chain": RJ_MA_CD_CHAIN_NOTE,
  "rjm-cd-implicit": RJ_MA_CD_IMPLICIT_NOTE,
  "rjm-cd-explog": RJ_MA_CD_EXPLOG_NOTE,
  "rjm-cd-parametric": RJ_MA_CD_PARAMETRIC_NOTE,
  "rjm-cd-second": RJ_MA_CD_SECOND_NOTE,
};

export const RJ_MA_CD_SLUGS = Object.keys(RJ_MA_CD_NOTES);
