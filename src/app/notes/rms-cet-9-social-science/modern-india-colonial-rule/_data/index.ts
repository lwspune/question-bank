import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_MC_COMPANY_NOTE } from "./company";

export { RMS9_COLONIAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-social-science/modern-india-colonial-rule/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-mc-` here and `rms9mc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/modern-india-colonial-rule.ts). Order matches `subtopicOrder`.
 */
export const RMS9_COLONIAL_NOTES: Record<string, SubtopicNote> = {
  "rms9-mc-company": RMS9_MC_COMPANY_NOTE,
};

export const RMS9_COLONIAL_SLUGS = Object.keys(RMS9_COLONIAL_NOTES);
