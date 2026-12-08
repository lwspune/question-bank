import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_RD_LAND_NOTE } from "./land";
import { RMS9_RD_INDUSTRY_NOTE } from "./industry";

export { RMS9_RESOURCES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-social-science/resources-and-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-rd-` here and `rms9rd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/resources-and-development.ts). Order matches `subtopicOrder`.
 */
export const RMS9_RESOURCES_NOTES: Record<string, SubtopicNote> = {
  "rms9-rd-land": RMS9_RD_LAND_NOTE,
  "rms9-rd-industry": RMS9_RD_INDUSTRY_NOTE,
};

export const RMS9_RESOURCES_SLUGS = Object.keys(RMS9_RESOURCES_NOTES);
