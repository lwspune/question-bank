import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_SFD_FAIRS_NOTE } from "./fairs";
import { RRU_SFD_DAYS_NOTE } from "./days";

export { RRU_FESTIVALS_AND_DAYS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-static-gk/festivals-and-days/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-sfd-` here and `rrusfd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/festivals-and-days.ts). Order matches `subtopicOrder`.
 */
export const RRU_FESTIVALS_AND_DAYS_NOTES: Record<string, SubtopicNote> = {
  "rru-sfd-fairs": RRU_SFD_FAIRS_NOTE,
  "rru-sfd-days": RRU_SFD_DAYS_NOTE,
};

export const RRU_FESTIVALS_AND_DAYS_SLUGS = Object.keys(RRU_FESTIVALS_AND_DAYS_NOTES);
