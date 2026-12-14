import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_UG_PRESIDENT_NOTE } from "./president";
import { MPSCS_UG_PARLIAMENT_NOTE } from "./parliament";
import { MPSCS_UG_PROCEDURE_NOTE } from "./procedure";
import { MPSCS_UG_STATE_NOTE } from "./state";
import { MPSCS_UG_INTERSTATE_NOTE } from "./interstate";

export { MPSCS_UNION_AND_STATE_GOVERNMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-polity/union-and-state-government/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ug-` here and `mpscsug-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/union-and-state-government.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_UNION_AND_STATE_GOVERNMENT_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ug-president": MPSCS_UG_PRESIDENT_NOTE,
  "mpscs-ug-parliament": MPSCS_UG_PARLIAMENT_NOTE,
  "mpscs-ug-procedure": MPSCS_UG_PROCEDURE_NOTE,
  "mpscs-ug-state": MPSCS_UG_STATE_NOTE,
  "mpscs-ug-interstate": MPSCS_UG_INTERSTATE_NOTE,
};

export const MPSCS_UNION_AND_STATE_GOVERNMENT_SLUGS = Object.keys(MPSCS_UNION_AND_STATE_GOVERNMENT_NOTES);
