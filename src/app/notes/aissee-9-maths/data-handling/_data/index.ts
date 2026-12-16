import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_DH_GRAPHS_NOTE } from "./graphs";
import { AIS9_DH_MEAN_NOTE } from "./mean";
import { AIS9_DH_PIE_NOTE } from "./pie";

export { AIS9_MADATAHANDLING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/data-handling/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-dh-` here and `ais9dh-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/data-handling.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MADATAHANDLING_NOTES: Record<string, SubtopicNote> = {
  "ais9-dh-graphs": AIS9_DH_GRAPHS_NOTE,
  "ais9-dh-mean": AIS9_DH_MEAN_NOTE,
  "ais9-dh-pie": AIS9_DH_PIE_NOTE,
};

export const AIS9_MADATAHANDLING_SLUGS = Object.keys(AIS9_MADATAHANDLING_NOTES);
