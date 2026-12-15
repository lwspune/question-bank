import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_FK_MARKETS_NOTE } from "./markets";
import { CUET_BS_FK_EXCHANGE_NOTE } from "./exchange";

export { CUET_BS_FK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/financial-markets/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-fk-` here and `cuetsfk-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/financial-markets.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_FK_NOTES: Record<string, SubtopicNote> = {
  "cuets-fk-markets": CUET_BS_FK_MARKETS_NOTE,
  "cuets-fk-exchange": CUET_BS_FK_EXCHANGE_NOTE,
};

export const CUET_BS_FK_SLUGS = Object.keys(CUET_BS_FK_NOTES);
