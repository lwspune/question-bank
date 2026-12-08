import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_IG_GRAPHS_NOTE } from "./graphs";

export { RMS9_GRAPHS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/introduction-to-graphs/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-ig-` here and `rms9ig-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/introduction-to-graphs.ts). Order matches `subtopicOrder`.
 */
export const RMS9_GRAPHS_NOTES: Record<string, SubtopicNote> = {
  "rms9-ig-graphs": RMS9_IG_GRAPHS_NOTE,
};

export const RMS9_GRAPHS_SLUGS = Object.keys(RMS9_GRAPHS_NOTES);
