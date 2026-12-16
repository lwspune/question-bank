import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_NS_DIVISIBILITY_NOTE } from "./divisibility";
import { AIS9_NS_PUZZLES_NOTE } from "./puzzles";

export { AIS9_MANUMBERSYSTEM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/number-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ns-` here and `ais9ns-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/number-system.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MANUMBERSYSTEM_NOTES: Record<string, SubtopicNote> = {
  "ais9-ns-divisibility": AIS9_NS_DIVISIBILITY_NOTE,
  "ais9-ns-puzzles": AIS9_NS_PUZZLES_NOTE,
};

export const AIS9_MANUMBERSYSTEM_SLUGS = Object.keys(AIS9_MANUMBERSYSTEM_NOTES);
