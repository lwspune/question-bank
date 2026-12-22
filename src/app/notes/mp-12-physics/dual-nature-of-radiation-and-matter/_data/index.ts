import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_DN_EMISSION_NOTE } from "./emission";
import { MP_PH_DN_PHOTOELECTRIC_NOTE } from "./photoelectric";
import { MP_PH_DN_EINSTEIN_NOTE } from "./einstein";
import { MP_PH_DN_MATTER_NOTE } from "./matter";

export { MP_PH_DN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/dual-nature-of-radiation-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-dn-` here and `mppdn-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_DN_NOTES: Record<string, SubtopicNote> = {
  "mpp-dn-emission": MP_PH_DN_EMISSION_NOTE,
  "mpp-dn-photoelectric": MP_PH_DN_PHOTOELECTRIC_NOTE,
  "mpp-dn-einstein": MP_PH_DN_EINSTEIN_NOTE,
  "mpp-dn-matter": MP_PH_DN_MATTER_NOTE,
};

export const MP_PH_DN_SLUGS = Object.keys(MP_PH_DN_NOTES);
