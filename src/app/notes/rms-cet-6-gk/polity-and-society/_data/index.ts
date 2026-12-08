import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_PS_GOVERNMENT_NOTE } from "./government";
import { RMS6_PS_SYMBOLS_NOTE } from "./symbols";

export { RMS6_POLITY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-gk/polity-and-society/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-ps-` here and `rms6ps-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/polity-and-society.ts). Order matches `subtopicOrder`.
 */
export const RMS6_POLITY_NOTES: Record<string, SubtopicNote> = {
  "rms6-ps-government": RMS6_PS_GOVERNMENT_NOTE,
  "rms6-ps-symbols": RMS6_PS_SYMBOLS_NOTE,
};

export const RMS6_POLITY_SLUGS = Object.keys(RMS6_POLITY_NOTES);
