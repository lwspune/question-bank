import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_DM_ORDER_NOTE } from "./order";
import { MPSCS_DM_INTEGRITY_NOTE } from "./integrity";
import { MPSCS_DM_CARE_NOTE } from "./care";
import { MPSCS_DM_AWARE_NOTE } from "./aware";
import { MPSCS_DM_PLAN_NOTE } from "./plan";

export { MPSCS_DECISION_MAKING_AND_PROBLEM_SOLVING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-decision-making/decision-making-and-problem-solving/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-dm-` here and `mpscsdm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/decision-making-and-problem-solving.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_DECISION_MAKING_AND_PROBLEM_SOLVING_NOTES: Record<string, SubtopicNote> = {
  "mpscs-dm-order": MPSCS_DM_ORDER_NOTE,
  "mpscs-dm-integrity": MPSCS_DM_INTEGRITY_NOTE,
  "mpscs-dm-care": MPSCS_DM_CARE_NOTE,
  "mpscs-dm-aware": MPSCS_DM_AWARE_NOTE,
  "mpscs-dm-plan": MPSCS_DM_PLAN_NOTE,
};

export const MPSCS_DECISION_MAKING_AND_PROBLEM_SOLVING_SLUGS = Object.keys(MPSCS_DECISION_MAKING_AND_PROBLEM_SOLVING_NOTES);
