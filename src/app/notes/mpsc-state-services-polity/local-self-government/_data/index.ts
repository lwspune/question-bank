import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_LS_LOCAL_NOTE } from "./local";

export { MPSCS_LOCAL_SELF_GOVERNMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-polity/local-self-government/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ls-` here and `mpscsls-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/local-self-government.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_LOCAL_SELF_GOVERNMENT_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ls-local": MPSCS_LS_LOCAL_NOTE,
};

export const MPSCS_LOCAL_SELF_GOVERNMENT_SLUGS = Object.keys(MPSCS_LOCAL_SELF_GOVERNMENT_NOTES);
