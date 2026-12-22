import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_CD_CONTINUITY_NOTE } from "./continuity";
import { MP_MA_CD_CHAIN_NOTE } from "./chain";
import { MP_MA_CD_IMPLICIT_NOTE } from "./implicit";
import { MP_MA_CD_EXPLOG_NOTE } from "./explog";
import { MP_MA_CD_LOGDIFF_NOTE } from "./logdiff";
import { MP_MA_CD_PARAMETRIC_NOTE } from "./parametric";
import { MP_MA_CD_SECOND_NOTE } from "./second";

export { MP_MA_CD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/continuity-and-differentiability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-cd-` here and `mpmcd-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_CD_NOTES: Record<string, SubtopicNote> = {
  "mpm-cd-continuity": MP_MA_CD_CONTINUITY_NOTE,
  "mpm-cd-chain": MP_MA_CD_CHAIN_NOTE,
  "mpm-cd-implicit": MP_MA_CD_IMPLICIT_NOTE,
  "mpm-cd-explog": MP_MA_CD_EXPLOG_NOTE,
  "mpm-cd-logdiff": MP_MA_CD_LOGDIFF_NOTE,
  "mpm-cd-parametric": MP_MA_CD_PARAMETRIC_NOTE,
  "mpm-cd-second": MP_MA_CD_SECOND_NOTE,
};

export const MP_MA_CD_SLUGS = Object.keys(MP_MA_CD_NOTES);
