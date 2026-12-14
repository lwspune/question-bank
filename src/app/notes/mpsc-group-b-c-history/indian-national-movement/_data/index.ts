import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_INM_ASSOCIATIONS_NOTE } from "./associations";
import { MPSCG_INM_CONGRESS_NOTE } from "./congress";
import { MPSCG_INM_SWADESHI_NOTE } from "./swadeshi";
import { MPSCG_INM_REVOLUTIONARIES_NOTE } from "./revolutionaries";
import { MPSCG_INM_GANDHI_NOTE } from "./gandhi";
import { MPSCG_INM_GROUPS_NOTE } from "./groups";
import { MPSCG_INM_REFORMS_NOTE } from "./reforms";
import { MPSCG_INM_COMMUNAL_NOTE } from "./communal";

export { MPSCG_INDIAN_NATIONAL_MOVEMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-history/indian-national-movement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-inm-` here and `mpscginm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/indian-national-movement.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_INDIAN_NATIONAL_MOVEMENT_NOTES: Record<string, SubtopicNote> = {
  "mpscg-inm-associations": MPSCG_INM_ASSOCIATIONS_NOTE,
  "mpscg-inm-congress": MPSCG_INM_CONGRESS_NOTE,
  "mpscg-inm-swadeshi": MPSCG_INM_SWADESHI_NOTE,
  "mpscg-inm-revolutionaries": MPSCG_INM_REVOLUTIONARIES_NOTE,
  "mpscg-inm-gandhi": MPSCG_INM_GANDHI_NOTE,
  "mpscg-inm-groups": MPSCG_INM_GROUPS_NOTE,
  "mpscg-inm-reforms": MPSCG_INM_REFORMS_NOTE,
  "mpscg-inm-communal": MPSCG_INM_COMMUNAL_NOTE,
};

export const MPSCG_INDIAN_NATIONAL_MOVEMENT_SLUGS = Object.keys(MPSCG_INDIAN_NATIONAL_MOVEMENT_NOTES);
