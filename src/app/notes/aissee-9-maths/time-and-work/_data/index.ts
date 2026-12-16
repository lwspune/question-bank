import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_TI_MANDAYS_NOTE } from "./mandays";
import { AIS9_TI_TOGETHER_NOTE } from "./together";
import { AIS9_TI_PIPES_NOTE } from "./pipes";

export { AIS9_MBTIMEWORK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/time-and-work/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ti-` here and `ais9ti-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/time-and-work.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MBTIMEWORK_NOTES: Record<string, SubtopicNote> = {
  "ais9-ti-mandays": AIS9_TI_MANDAYS_NOTE,
  "ais9-ti-together": AIS9_TI_TOGETHER_NOTE,
  "ais9-ti-pipes": AIS9_TI_PIPES_NOTE,
};

export const AIS9_MBTIMEWORK_SLUGS = Object.keys(AIS9_MBTIMEWORK_NOTES);
