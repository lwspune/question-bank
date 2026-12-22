import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_SI_BRACKETS_NOTE } from "./brackets";
import { RRU_SI_DECIMALS_NOTE } from "./decimals";
import { RRU_SI_OF_NOTE } from "./of";
import { RRU_SI_ROOTS_NOTE } from "./roots";
import { RRU_SI_INDICES_NOTE } from "./indices";
import { RRU_SI_EQUATIONS_NOTE } from "./equations";

export { RRU_SURDS_INDICES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/surds-indices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-si-` here and `rrusi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/surds-indices.ts). Order matches `subtopicOrder`.
 */
export const RRU_SURDS_INDICES_NOTES: Record<string, SubtopicNote> = {
  "rru-si-brackets": RRU_SI_BRACKETS_NOTE,
  "rru-si-decimals": RRU_SI_DECIMALS_NOTE,
  "rru-si-of": RRU_SI_OF_NOTE,
  "rru-si-roots": RRU_SI_ROOTS_NOTE,
  "rru-si-indices": RRU_SI_INDICES_NOTE,
  "rru-si-equations": RRU_SI_EQUATIONS_NOTE,
};

export const RRU_SURDS_INDICES_SLUGS = Object.keys(RRU_SURDS_INDICES_NOTES);
