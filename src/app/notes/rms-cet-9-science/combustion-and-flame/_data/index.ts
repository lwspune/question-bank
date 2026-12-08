import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_CF_COMBUSTION_NOTE } from "./combustion";

export { RMS9_COMBUSTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/combustion-and-flame/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-cf-` here and `rms9cf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/combustion-and-flame.ts). Order matches `subtopicOrder`.
 */
export const RMS9_COMBUSTION_NOTES: Record<string, SubtopicNote> = {
  "rms9-cf-combustion": RMS9_CF_COMBUSTION_NOTE,
};

export const RMS9_COMBUSTION_SLUGS = Object.keys(RMS9_COMBUSTION_NOTES);
