import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_SAC_DANCES_NOTE } from "./dances";
import { CHSL_SAC_MUSIC_NOTE } from "./music";
import { CHSL_SAC_SONGS_NOTE } from "./songs";
import { CHSL_SAC_HERITAGE_NOTE } from "./heritage";

export { CHSL_ART_AND_CULTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-static-gk/art-and-culture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-sac-` here and `chslsac-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/art-and-culture.ts). Order matches `subtopicOrder`.
 */
export const CHSL_ART_AND_CULTURE_NOTES: Record<string, SubtopicNote> = {
  "chsl-sac-dances": CHSL_SAC_DANCES_NOTE,
  "chsl-sac-music": CHSL_SAC_MUSIC_NOTE,
  "chsl-sac-songs": CHSL_SAC_SONGS_NOTE,
  "chsl-sac-heritage": CHSL_SAC_HERITAGE_NOTE,
};

export const CHSL_ART_AND_CULTURE_SLUGS = Object.keys(CHSL_ART_AND_CULTURE_NOTES);
