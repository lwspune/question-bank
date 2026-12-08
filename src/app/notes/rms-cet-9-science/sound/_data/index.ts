import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_SO_SOUND_NOTE } from "./sound";

export { RMS9_SOUND_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/sound/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-so-` here and `rms9so-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/sound.ts). Order matches `subtopicOrder`.
 */
export const RMS9_SOUND_NOTES: Record<string, SubtopicNote> = {
  "rms9-so-sound": RMS9_SO_SOUND_NOTE,
};

export const RMS9_SOUND_SLUGS = Object.keys(RMS9_SOUND_NOTES);
