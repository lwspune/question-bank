import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_MN_METALS_NOTE } from "./metals";

export { RMS9_METALS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/materials-metals-and-non-metals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-mn-` here and `rms9mn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/materials-metals-and-non-metals.ts). Order matches `subtopicOrder`.
 */
export const RMS9_METALS_NOTES: Record<string, SubtopicNote> = {
  "rms9-mn-metals": RMS9_MN_METALS_NOTE,
};

export const RMS9_METALS_SLUGS = Object.keys(RMS9_METALS_NOTES);
