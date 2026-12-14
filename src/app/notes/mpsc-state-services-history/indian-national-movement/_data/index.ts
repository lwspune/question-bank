import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_INM_FOUNDING_NOTE } from "./founding";
import { MPSCS_INM_SWADESHI_NOTE } from "./swadeshi";
import { MPSCS_INM_REVOLUTIONARIES_NOTE } from "./revolutionaries";
import { MPSCS_INM_GANDHI_NOTE } from "./gandhi";
import { MPSCS_INM_GROUPS_NOTE } from "./groups";
import { MPSCS_INM_SWARAJISTS_NOTE } from "./swarajists";
import { MPSCS_INM_TRANSFER_NOTE } from "./transfer";

export { MPSCS_INDIAN_NATIONAL_MOVEMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-history/indian-national-movement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-inm-` here and `mpscsinm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/indian-national-movement.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_INDIAN_NATIONAL_MOVEMENT_NOTES: Record<string, SubtopicNote> = {
  "mpscs-inm-founding": MPSCS_INM_FOUNDING_NOTE,
  "mpscs-inm-swadeshi": MPSCS_INM_SWADESHI_NOTE,
  "mpscs-inm-revolutionaries": MPSCS_INM_REVOLUTIONARIES_NOTE,
  "mpscs-inm-gandhi": MPSCS_INM_GANDHI_NOTE,
  "mpscs-inm-groups": MPSCS_INM_GROUPS_NOTE,
  "mpscs-inm-swarajists": MPSCS_INM_SWARAJISTS_NOTE,
  "mpscs-inm-transfer": MPSCS_INM_TRANSFER_NOTE,
};

export const MPSCS_INDIAN_NATIONAL_MOVEMENT_SLUGS = Object.keys(MPSCS_INDIAN_NATIONAL_MOVEMENT_NOTES);
