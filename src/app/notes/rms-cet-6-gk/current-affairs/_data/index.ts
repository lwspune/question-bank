import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_CA_SPORTS_NOTE } from "./sports";
import { RMS6_CA_INDIA_NOTE } from "./india";
import { RMS6_CA_WORLD_NOTE } from "./world";

export { RMS6_CURRENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-gk/current-affairs/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-ca-` here and `rms6ca-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/current-affairs.ts). Order matches `subtopicOrder`.
 */
export const RMS6_CURRENT_NOTES: Record<string, SubtopicNote> = {
  "rms6-ca-sports": RMS6_CA_SPORTS_NOTE,
  "rms6-ca-india": RMS6_CA_INDIA_NOTE,
  "rms6-ca-world": RMS6_CA_WORLD_NOTE,
};

export const RMS6_CURRENT_SLUGS = Object.keys(RMS6_CURRENT_NOTES);
