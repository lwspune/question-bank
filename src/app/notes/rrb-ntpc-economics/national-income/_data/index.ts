import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_XNI_SECTORS_NOTE } from "./sectors";
import { RRB_XNI_DEVELOPMENT_NOTE } from "./development";
import { RRB_XNI_POVERTY_NOTE } from "./poverty";
import { RRB_XNI_LPG_NOTE } from "./lpg";
import { RRB_XNI_INDUSTRY_NOTE } from "./industry";

export { RRB_NATIONAL_INCOME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-economics/national-income/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-xni-` here and `rrbxni-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/national-income.ts). Order matches `subtopicOrder`.
 */
export const RRB_NATIONAL_INCOME_NOTES: Record<string, SubtopicNote> = {
  "rrb-xni-sectors": RRB_XNI_SECTORS_NOTE,
  "rrb-xni-development": RRB_XNI_DEVELOPMENT_NOTE,
  "rrb-xni-poverty": RRB_XNI_POVERTY_NOTE,
  "rrb-xni-lpg": RRB_XNI_LPG_NOTE,
  "rrb-xni-industry": RRB_XNI_INDUSTRY_NOTE,
};

export const RRB_NATIONAL_INCOME_SLUGS = Object.keys(RRB_NATIONAL_INCOME_NOTES);
