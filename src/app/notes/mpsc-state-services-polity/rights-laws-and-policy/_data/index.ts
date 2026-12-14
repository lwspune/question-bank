import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_RL_CITIZENS_NOTE } from "./citizens";
import { MPSCS_RL_WELFARE_NOTE } from "./welfare";
import { MPSCS_RL_LAWS_NOTE } from "./laws";

export { MPSCS_RIGHTS_LAWS_AND_POLICY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-polity/rights-laws-and-policy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-rl-` here and `mpscsrl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/rights-laws-and-policy.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_RIGHTS_LAWS_AND_POLICY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-rl-citizens": MPSCS_RL_CITIZENS_NOTE,
  "mpscs-rl-welfare": MPSCS_RL_WELFARE_NOTE,
  "mpscs-rl-laws": MPSCS_RL_LAWS_NOTE,
};

export const MPSCS_RIGHTS_LAWS_AND_POLICY_SLUGS = Object.keys(MPSCS_RIGHTS_LAWS_AND_POLICY_NOTES);
