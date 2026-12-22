import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_PFR_RIGHTS_NOTE } from "./rights";
import { RRU_PFR_PRINCIPLES_NOTE } from "./principles";
import { RRU_PFR_LOCAL_NOTE } from "./local";

export { RRU_RIGHTS_DPSP_LOCAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-polity/rights-dpsp-local/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-pfr-` here and `rrupfr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/rights-dpsp-local.ts). Order matches `subtopicOrder`.
 */
export const RRU_RIGHTS_DPSP_LOCAL_NOTES: Record<string, SubtopicNote> = {
  "rru-pfr-rights": RRU_PFR_RIGHTS_NOTE,
  "rru-pfr-principles": RRU_PFR_PRINCIPLES_NOTE,
  "rru-pfr-local": RRU_PFR_LOCAL_NOTE,
};

export const RRU_RIGHTS_DPSP_LOCAL_SLUGS = Object.keys(RRU_RIGHTS_DPSP_LOCAL_NOTES);
