import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_SN_BODY_NOTE } from "./body";
import { RMS6_SN_LIVING_NOTE } from "./living";
import { RMS6_SN_MATTER_NOTE } from "./matter";

export { RMS6_SCIENCE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-gk/science/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-sn-` here and `rms6sn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/science.ts). Order matches `subtopicOrder`.
 */
export const RMS6_SCIENCE_NOTES: Record<string, SubtopicNote> = {
  "rms6-sn-body": RMS6_SN_BODY_NOTE,
  "rms6-sn-living": RMS6_SN_LIVING_NOTE,
  "rms6-sn-matter": RMS6_SN_MATTER_NOTE,
};

export const RMS6_SCIENCE_SLUGS = Object.keys(RMS6_SCIENCE_NOTES);
