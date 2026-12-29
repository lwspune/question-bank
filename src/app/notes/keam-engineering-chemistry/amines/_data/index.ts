import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_AM_PREPARE_NOTE } from "./prepare";
import { KEC_AM_BASIC_NOTE } from "./basic";
import { KEC_AM_REACT_NOTE } from "./react";

export { KEC_AM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/amines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-am-` here and `kecam-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_AM_NOTES: Record<string, SubtopicNote> = {
  "kec-am-prepare": KEC_AM_PREPARE_NOTE,
  "kec-am-basic": KEC_AM_BASIC_NOTE,
  "kec-am-react": KEC_AM_REACT_NOTE,
};

export const KEC_AM_SLUGS = Object.keys(KEC_AM_NOTES);
