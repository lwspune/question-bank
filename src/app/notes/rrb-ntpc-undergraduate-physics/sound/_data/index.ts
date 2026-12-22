import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_FSO_WAVES_NOTE } from "./waves";

export { RRU_SOUND_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-physics/sound/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-fso-` here and `rrufso-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/sound.ts). Order matches `subtopicOrder`.
 */
export const RRU_SOUND_NOTES: Record<string, SubtopicNote> = {
  "rru-fso-waves": RRU_FSO_WAVES_NOTE,
};

export const RRU_SOUND_SLUGS = Object.keys(RRU_SOUND_NOTES);
