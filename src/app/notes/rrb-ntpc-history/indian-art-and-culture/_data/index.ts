import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_IA_DANCE_NOTE } from "./dance";
import { RRB_IA_MUSIC_NOTE } from "./music";

export { RRB_INDIAN_ART_AND_CULTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-history/indian-art-and-culture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ia-` here and `rrbia-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/indian-art-and-culture.ts). Order matches `subtopicOrder`.
 */
export const RRB_INDIAN_ART_AND_CULTURE_NOTES: Record<string, SubtopicNote> = {
  "rrb-ia-dance": RRB_IA_DANCE_NOTE,
  "rrb-ia-music": RRB_IA_MUSIC_NOTE,
};

export const RRB_INDIAN_ART_AND_CULTURE_SLUGS = Object.keys(RRB_INDIAN_ART_AND_CULTURE_NOTES);
