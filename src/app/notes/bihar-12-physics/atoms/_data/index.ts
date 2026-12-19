import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_AT_SPECTRA_NOTE } from "./spectra";
import { BH_PH_AT_BOHR_NOTE } from "./bohr";
import { BH_PH_AT_LINES_NOTE } from "./lines";

export { BH_PH_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/atoms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-at-` here and `bhpat-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_AT_NOTES: Record<string, SubtopicNote> = {
  "bhp-at-spectra": BH_PH_AT_SPECTRA_NOTE,
  "bhp-at-bohr": BH_PH_AT_BOHR_NOTE,
  "bhp-at-lines": BH_PH_AT_LINES_NOTE,
};

export const BH_PH_AT_SLUGS = Object.keys(BH_PH_AT_NOTES);
