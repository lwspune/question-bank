import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_CD_CONTINUITY_NOTE } from "./continuity";
import { KA_MA_CD_CHAIN_NOTE } from "./chain";
import { KA_MA_CD_IMPLICIT_NOTE } from "./implicit";
import { KA_MA_CD_EXPLOG_NOTE } from "./explog";
import { KA_MA_CD_LOGDIFF_NOTE } from "./logdiff";
import { KA_MA_CD_PARAMETRIC_NOTE } from "./parametric";
import { KA_MA_CD_SECOND_NOTE } from "./second";

export { KA_MA_CD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/continuity-and-differentiability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-cd-` here and `kamcd-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_CD_NOTES: Record<string, SubtopicNote> = {
  "kam-cd-continuity": KA_MA_CD_CONTINUITY_NOTE,
  "kam-cd-chain": KA_MA_CD_CHAIN_NOTE,
  "kam-cd-implicit": KA_MA_CD_IMPLICIT_NOTE,
  "kam-cd-explog": KA_MA_CD_EXPLOG_NOTE,
  "kam-cd-logdiff": KA_MA_CD_LOGDIFF_NOTE,
  "kam-cd-parametric": KA_MA_CD_PARAMETRIC_NOTE,
  "kam-cd-second": KA_MA_CD_SECOND_NOTE,
};

export const KA_MA_CD_SLUGS = Object.keys(KA_MA_CD_NOTES);
