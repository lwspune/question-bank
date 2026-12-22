import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_AT_RUTHERFORD_NOTE } from "./rutherford";
import { RJ_PH_AT_SPECTRA_NOTE } from "./spectra";
import { RJ_PH_AT_BOHR_NOTE } from "./bohr";
import { RJ_PH_AT_DEBROGLIE_NOTE } from "./debroglie";

export { RJ_PH_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/atoms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-at-` here and `rjpat-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_AT_NOTES: Record<string, SubtopicNote> = {
  "rjp-at-rutherford": RJ_PH_AT_RUTHERFORD_NOTE,
  "rjp-at-spectra": RJ_PH_AT_SPECTRA_NOTE,
  "rjp-at-bohr": RJ_PH_AT_BOHR_NOTE,
  "rjp-at-debroglie": RJ_PH_AT_DEBROGLIE_NOTE,
};

export const RJ_PH_AT_SLUGS = Object.keys(RJ_PH_AT_NOTES);
