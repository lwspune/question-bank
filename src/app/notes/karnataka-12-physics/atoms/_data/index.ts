import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_AT_SCATTERING_NOTE } from "./scattering";
import { KA_PH_AT_BOHR_NOTE } from "./bohr";

export { KA_PH_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/atoms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-at-` here and `kapat-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_AT_NOTES: Record<string, SubtopicNote> = {
  "kap-at-scattering": KA_PH_AT_SCATTERING_NOTE,
  "kap-at-bohr": KA_PH_AT_BOHR_NOTE,
};

export const KA_PH_AT_SLUGS = Object.keys(KA_PH_AT_NOTES);
