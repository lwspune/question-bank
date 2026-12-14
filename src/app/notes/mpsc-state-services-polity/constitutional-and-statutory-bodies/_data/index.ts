import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_CB_COMMISSIONS_NOTE } from "./commissions";
import { MPSCS_CB_WELFARE_NOTE } from "./welfare";
import { MPSCS_CB_BODIES_NOTE } from "./bodies";

export { MPSCS_CONSTITUTIONAL_AND_STATUTORY_BODIES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-polity/constitutional-and-statutory-bodies/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-cb-` here and `mpscscb-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/constitutional-and-statutory-bodies.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_CONSTITUTIONAL_AND_STATUTORY_BODIES_NOTES: Record<string, SubtopicNote> = {
  "mpscs-cb-commissions": MPSCS_CB_COMMISSIONS_NOTE,
  "mpscs-cb-welfare": MPSCS_CB_WELFARE_NOTE,
  "mpscs-cb-bodies": MPSCS_CB_BODIES_NOTE,
};

export const MPSCS_CONSTITUTIONAL_AND_STATUTORY_BODIES_SLUGS = Object.keys(MPSCS_CONSTITUTIONAL_AND_STATUTORY_BODIES_NOTES);
