import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_CG_RIGHTS_NOTE } from "./rights";
import { RMS9_CG_GOVERNMENT_NOTE } from "./government";

export { RMS9_CONSTITUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-social-science/the-constitution-and-government/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-cg-` here and `rms9cg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/the-constitution-and-government.ts). Order matches `subtopicOrder`.
 */
export const RMS9_CONSTITUTION_NOTES: Record<string, SubtopicNote> = {
  "rms9-cg-rights": RMS9_CG_RIGHTS_NOTE,
  "rms9-cg-government": RMS9_CG_GOVERNMENT_NOTE,
};

export const RMS9_CONSTITUTION_SLUGS = Object.keys(RMS9_CONSTITUTION_NOTES);
