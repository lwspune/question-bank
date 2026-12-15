import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_IP_WORK_NOTE } from "./work";
import { MPSCS_IP_SELF_NOTE } from "./self";

export { MPSCS_INTERPERSONAL_AND_COMMUNICATION_SKILLS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-decision-making/interpersonal-and-communication-skills/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ip-` here and `mpscsip-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/interpersonal-and-communication-skills.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_INTERPERSONAL_AND_COMMUNICATION_SKILLS_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ip-work": MPSCS_IP_WORK_NOTE,
  "mpscs-ip-self": MPSCS_IP_SELF_NOTE,
};

export const MPSCS_INTERPERSONAL_AND_COMMUNICATION_SKILLS_SLUGS = Object.keys(MPSCS_INTERPERSONAL_AND_COMMUNICATION_SKILLS_NOTES);
