import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_AD_PREPARE_NOTE } from "./prepare";
import { KEC_AD_REACT_NOTE } from "./react";
import { KEC_AD_ACIDS_NOTE } from "./acids";

export { KEC_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/aldehydes-ketones-acids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-ad-` here and `kecad-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_AD_NOTES: Record<string, SubtopicNote> = {
  "kec-ad-prepare": KEC_AD_PREPARE_NOTE,
  "kec-ad-react": KEC_AD_REACT_NOTE,
  "kec-ad-acids": KEC_AD_ACIDS_NOTE,
};

export const KEC_AD_SLUGS = Object.keys(KEC_AD_NOTES);
