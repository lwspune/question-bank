import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_AC_RMS_NOTE } from "./rms";
import { KEP_AC_ELEMENTS_NOTE } from "./elements";
import { KEP_AC_LCR_NOTE } from "./lcr";

export { KEP_AC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/alternating-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-ac-` here and `kepac-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_AC_NOTES: Record<string, SubtopicNote> = {
  "kep-ac-rms": KEP_AC_RMS_NOTE,
  "kep-ac-elements": KEP_AC_ELEMENTS_NOTE,
  "kep-ac-lcr": KEP_AC_LCR_NOTE,
};

export const KEP_AC_SLUGS = Object.keys(KEP_AC_NOTES);
