import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_CS_LEGISLATIVE_NOTE } from "./legislative";
import { MPSCG_CS_FINANCE_NOTE } from "./finance";

export { MPSCG_CENTRE_STATE_RELATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-polity/centre-state-relations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-cs-` here and `mpscgcs-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/centre-state-relations.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_CENTRE_STATE_RELATIONS_NOTES: Record<string, SubtopicNote> = {
  "mpscg-cs-legislative": MPSCG_CS_LEGISLATIVE_NOTE,
  "mpscg-cs-finance": MPSCG_CS_FINANCE_NOTE,
};

export const MPSCG_CENTRE_STATE_RELATIONS_SLUGS = Object.keys(MPSCG_CENTRE_STATE_RELATIONS_NOTES);
