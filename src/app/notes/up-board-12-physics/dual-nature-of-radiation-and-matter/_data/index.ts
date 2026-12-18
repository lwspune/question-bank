import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_DN_EMISSION_NOTE } from "./emission";
import { UP_PH_DN_PHOTOELECTRIC_NOTE } from "./photoelectric";
import { UP_PH_DN_EINSTEIN_NOTE } from "./einstein";
import { UP_PH_DN_MATTER_NOTE } from "./matter";

export { UP_PH_DN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/dual-nature-of-radiation-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-dn-` here and `uppdn-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_DN_NOTES: Record<string, SubtopicNote> = {
  "upp-dn-emission": UP_PH_DN_EMISSION_NOTE,
  "upp-dn-photoelectric": UP_PH_DN_PHOTOELECTRIC_NOTE,
  "upp-dn-einstein": UP_PH_DN_EINSTEIN_NOTE,
  "upp-dn-matter": UP_PH_DN_MATTER_NOTE,
};

export const UP_PH_DN_SLUGS = Object.keys(UP_PH_DN_NOTES);
