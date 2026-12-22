import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_PFR_RIGHTS_NOTE } from "./rights";
import { CHSL_PFR_DUTIES_NOTE } from "./duties";

export { CHSL_RIGHTS_DPSP_LOCAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-polity/rights-dpsp-local/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-pfr-` here and `chslpfr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/rights-dpsp-local.ts). Order matches `subtopicOrder`.
 */
export const CHSL_RIGHTS_DPSP_LOCAL_NOTES: Record<string, SubtopicNote> = {
  "chsl-pfr-rights": CHSL_PFR_RIGHTS_NOTE,
  "chsl-pfr-duties": CHSL_PFR_DUTIES_NOTE,
};

export const CHSL_RIGHTS_DPSP_LOCAL_SLUGS = Object.keys(CHSL_RIGHTS_DPSP_LOCAL_NOTES);
