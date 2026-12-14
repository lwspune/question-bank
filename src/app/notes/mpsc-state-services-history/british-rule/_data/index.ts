import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_BR_COMPANY_NOTE } from "./company";
import { MPSCS_BR_ECONOMY_NOTE } from "./economy";
import { MPSCS_BR_ACTS_NOTE } from "./acts";

export { MPSCS_BRITISH_RULE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-history/british-rule/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-br-` here and `mpscsbr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/british-rule.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_BRITISH_RULE_NOTES: Record<string, SubtopicNote> = {
  "mpscs-br-company": MPSCS_BR_COMPANY_NOTE,
  "mpscs-br-economy": MPSCS_BR_ECONOMY_NOTE,
  "mpscs-br-acts": MPSCS_BR_ACTS_NOTE,
};

export const MPSCS_BRITISH_RULE_SLUGS = Object.keys(MPSCS_BRITISH_RULE_NOTES);
