import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_SAC_MUSIC_NOTE } from "./music";
import { RRU_SAC_INSTRUMENTS_NOTE } from "./instruments";
import { RRU_SAC_DANCES_NOTE } from "./dances";
import { RRU_SAC_HERITAGE_NOTE } from "./heritage";

export { RRU_ART_AND_CULTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-static-gk/art-and-culture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-sac-` here and `rrusac-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/art-and-culture.ts). Order matches `subtopicOrder`.
 */
export const RRU_ART_AND_CULTURE_NOTES: Record<string, SubtopicNote> = {
  "rru-sac-music": RRU_SAC_MUSIC_NOTE,
  "rru-sac-instruments": RRU_SAC_INSTRUMENTS_NOTE,
  "rru-sac-dances": RRU_SAC_DANCES_NOTE,
  "rru-sac-heritage": RRU_SAC_HERITAGE_NOTE,
};

export const RRU_ART_AND_CULTURE_SLUGS = Object.keys(RRU_ART_AND_CULTURE_NOTES);
