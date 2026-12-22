import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_DN_PHOTOELECTRIC_NOTE } from "./photoelectric";
import { RJ_PH_DN_EINSTEIN_NOTE } from "./einstein";
import { RJ_PH_DN_MATTER_NOTE } from "./matter";

export { RJ_PH_DN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/dual-nature-of-radiation-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-dn-` here and `rjpdn-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_DN_NOTES: Record<string, SubtopicNote> = {
  "rjp-dn-photoelectric": RJ_PH_DN_PHOTOELECTRIC_NOTE,
  "rjp-dn-einstein": RJ_PH_DN_EINSTEIN_NOTE,
  "rjp-dn-matter": RJ_PH_DN_MATTER_NOTE,
};

export const RJ_PH_DN_SLUGS = Object.keys(RJ_PH_DN_NOTES);
