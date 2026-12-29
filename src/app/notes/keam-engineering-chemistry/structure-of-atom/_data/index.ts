import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_SA_PHOTON_NOTE } from "./photon";
import { KEC_SA_BOHR_NOTE } from "./bohr";
import { KEC_SA_ORBITALS_NOTE } from "./orbitals";

export { KEC_SA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/structure-of-atom/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-sa-` here and `kecsa-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_SA_NOTES: Record<string, SubtopicNote> = {
  "kec-sa-photon": KEC_SA_PHOTON_NOTE,
  "kec-sa-bohr": KEC_SA_BOHR_NOTE,
  "kec-sa-orbitals": KEC_SA_ORBITALS_NOTE,
};

export const KEC_SA_SLUGS = Object.keys(KEC_SA_NOTES);
