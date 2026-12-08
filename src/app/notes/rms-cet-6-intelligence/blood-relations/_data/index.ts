import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_BR_RELATIONS_NOTE } from "./relations";
import { RMS6_BR_FAMILY_NOTE } from "./family";

export { RMS6_BLOOD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/blood-relations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-br-` here and `rms6br-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/blood-relations.ts). Order matches `subtopicOrder`.
 */
export const RMS6_BLOOD_NOTES: Record<string, SubtopicNote> = {
  "rms6-br-relations": RMS6_BR_RELATIONS_NOTE,
  "rms6-br-family": RMS6_BR_FAMILY_NOTE,
};

export const RMS6_BLOOD_SLUGS = Object.keys(RMS6_BLOOD_NOTES);
