import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_DN_EMISSION_NOTE } from "./emission";
import { BH_PH_DN_PHOTOELECTRIC_NOTE } from "./photoelectric";
import { BH_PH_DN_EINSTEIN_NOTE } from "./einstein";
import { BH_PH_DN_MATTER_NOTE } from "./matter";

export { BH_PH_DN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/dual-nature-of-radiation-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-dn-` here and `bhpdn-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_DN_NOTES: Record<string, SubtopicNote> = {
  "bhp-dn-emission": BH_PH_DN_EMISSION_NOTE,
  "bhp-dn-photoelectric": BH_PH_DN_PHOTOELECTRIC_NOTE,
  "bhp-dn-einstein": BH_PH_DN_EINSTEIN_NOTE,
  "bhp-dn-matter": BH_PH_DN_MATTER_NOTE,
};

export const BH_PH_DN_SLUGS = Object.keys(BH_PH_DN_NOTES);
