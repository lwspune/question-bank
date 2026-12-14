import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_LS_ORIGINS_NOTE } from "./origins";
import { MPSCG_LS_AMENDMENT_NOTE } from "./amendment";
import { MPSCG_LS_SABHA_NOTE } from "./sabha";
import { MPSCG_LS_SEVAK_NOTE } from "./sevak";
import { MPSCG_LS_URBAN_NOTE } from "./urban";

export { MPSCG_LOCAL_SELF_GOVERNMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-polity/local-self-government/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-ls-` here and `mpscgls-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/local-self-government.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_LOCAL_SELF_GOVERNMENT_NOTES: Record<string, SubtopicNote> = {
  "mpscg-ls-origins": MPSCG_LS_ORIGINS_NOTE,
  "mpscg-ls-amendment": MPSCG_LS_AMENDMENT_NOTE,
  "mpscg-ls-sabha": MPSCG_LS_SABHA_NOTE,
  "mpscg-ls-sevak": MPSCG_LS_SEVAK_NOTE,
  "mpscg-ls-urban": MPSCG_LS_URBAN_NOTE,
};

export const MPSCG_LOCAL_SELF_GOVERNMENT_SLUGS = Object.keys(MPSCG_LOCAL_SELF_GOVERNMENT_NOTES);
