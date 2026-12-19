import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_CD_CHAIN_NOTE } from "./chain";
import { BH_MA_CD_IMPLICIT_NOTE } from "./implicit";
import { BH_MA_CD_EXPLOG_NOTE } from "./explog";
import { BH_MA_CD_LOGDIFF_NOTE } from "./logdiff";
import { BH_MA_CD_PARAMETRIC_NOTE } from "./parametric";
import { BH_MA_CD_SECOND_NOTE } from "./second";

export { BH_MA_CD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/continuity-and-differentiability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-cd-` here and `bhmcd-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_CD_NOTES: Record<string, SubtopicNote> = {
  "bhm-cd-chain": BH_MA_CD_CHAIN_NOTE,
  "bhm-cd-implicit": BH_MA_CD_IMPLICIT_NOTE,
  "bhm-cd-explog": BH_MA_CD_EXPLOG_NOTE,
  "bhm-cd-logdiff": BH_MA_CD_LOGDIFF_NOTE,
  "bhm-cd-parametric": BH_MA_CD_PARAMETRIC_NOTE,
  "bhm-cd-second": BH_MA_CD_SECOND_NOTE,
};

export const BH_MA_CD_SLUGS = Object.keys(BH_MA_CD_NOTES);
