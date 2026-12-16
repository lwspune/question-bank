import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_SO_VIBRATION_NOTE } from "./vibration";

export { AIS9_SCSOUND_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/sound/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-so-` here and `ais9so-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/sound.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCSOUND_NOTES: Record<string, SubtopicNote> = {
  "ais9-so-vibration": AIS9_SO_VIBRATION_NOTE,
};

export const AIS9_SCSOUND_SLUGS = Object.keys(AIS9_SCSOUND_NOTES);
