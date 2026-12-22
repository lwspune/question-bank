import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_XNI_SECTORS_NOTE } from "./sectors";
import { RRU_XNI_INDUSTRY_NOTE } from "./industry";
import { RRU_XNI_REFORMS_NOTE } from "./reforms";
import { RRU_XNI_GLOBALISATION_NOTE } from "./globalisation";
import { RRU_XNI_POVERTY_NOTE } from "./poverty";
import { RRU_XNI_HDI_NOTE } from "./hdi";

export { RRU_NATIONAL_INCOME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-economics/national-income/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-xni-` here and `rruxni-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/national-income.ts). Order matches `subtopicOrder`.
 */
export const RRU_NATIONAL_INCOME_NOTES: Record<string, SubtopicNote> = {
  "rru-xni-sectors": RRU_XNI_SECTORS_NOTE,
  "rru-xni-industry": RRU_XNI_INDUSTRY_NOTE,
  "rru-xni-reforms": RRU_XNI_REFORMS_NOTE,
  "rru-xni-globalisation": RRU_XNI_GLOBALISATION_NOTE,
  "rru-xni-poverty": RRU_XNI_POVERTY_NOTE,
  "rru-xni-hdi": RRU_XNI_HDI_NOTE,
};

export const RRU_NATIONAL_INCOME_SLUGS = Object.keys(RRU_NATIONAL_INCOME_NOTES);
