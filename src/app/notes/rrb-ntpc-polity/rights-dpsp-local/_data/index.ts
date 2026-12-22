import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_PFR_RIGHTS_NOTE } from "./rights";
import { RRB_PFR_DPSP_NOTE } from "./dpsp";
import { RRB_PFR_LOCAL_NOTE } from "./local";

export { RRB_RIGHTS_DPSP_LOCAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-polity/rights-dpsp-local/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-pfr-` here and `rrbpfr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/rights-dpsp-local.ts). Order matches `subtopicOrder`.
 */
export const RRB_RIGHTS_DPSP_LOCAL_NOTES: Record<string, SubtopicNote> = {
  "rrb-pfr-rights": RRB_PFR_RIGHTS_NOTE,
  "rrb-pfr-dpsp": RRB_PFR_DPSP_NOTE,
  "rrb-pfr-local": RRB_PFR_LOCAL_NOTE,
};

export const RRB_RIGHTS_DPSP_LOCAL_SLUGS = Object.keys(RRB_RIGHTS_DPSP_LOCAL_NOTES);
