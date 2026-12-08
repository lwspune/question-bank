import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_FD_FRACTIONS_NOTE } from "./fractions";
import { RMS6_FD_DECIMALS_NOTE } from "./decimals";

export { RMS6_FRACTIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/fractions-and-decimals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-fd-` here and `rms6fd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/fractions-and-decimals.ts). Order matches `subtopicOrder`.
 */
export const RMS6_FRACTIONS_NOTES: Record<string, SubtopicNote> = {
  "rms6-fd-fractions": RMS6_FD_FRACTIONS_NOTE,
  "rms6-fd-decimals": RMS6_FD_DECIMALS_NOTE,
};

export const RMS6_FRACTIONS_SLUGS = Object.keys(RMS6_FRACTIONS_NOTES);
