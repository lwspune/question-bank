import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_AT_RUTHERFORD_NOTE } from "./rutherford";
import { UP_PH_AT_SPECTRA_NOTE } from "./spectra";
import { UP_PH_AT_BOHR_NOTE } from "./bohr";
import { UP_PH_AT_SERIES_NOTE } from "./series";
import { UP_PH_AT_DEBROGLIE_NOTE } from "./debroglie";

export { UP_PH_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/atoms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-at-` here and `uppat-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_AT_NOTES: Record<string, SubtopicNote> = {
  "upp-at-rutherford": UP_PH_AT_RUTHERFORD_NOTE,
  "upp-at-spectra": UP_PH_AT_SPECTRA_NOTE,
  "upp-at-bohr": UP_PH_AT_BOHR_NOTE,
  "upp-at-series": UP_PH_AT_SERIES_NOTE,
  "upp-at-debroglie": UP_PH_AT_DEBROGLIE_NOTE,
};

export const UP_PH_AT_SLUGS = Object.keys(UP_PH_AT_NOTES);
