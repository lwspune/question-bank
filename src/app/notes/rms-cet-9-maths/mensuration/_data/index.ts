import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_ME_PLANE_NOTE } from "./plane";
import { RMS9_ME_SOLIDS_NOTE } from "./solids";

export { RMS9_MENSURATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/mensuration/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-me-` here and `rms9me-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/mensuration.ts). Order matches `subtopicOrder`.
 */
export const RMS9_MENSURATION_NOTES: Record<string, SubtopicNote> = {
  "rms9-me-plane": RMS9_ME_PLANE_NOTE,
  "rms9-me-solids": RMS9_ME_SOLIDS_NOTE,
};

export const RMS9_MENSURATION_SLUGS = Object.keys(RMS9_MENSURATION_NOTES);
