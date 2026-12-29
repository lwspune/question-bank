import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_HA_CLASSES_NOTE } from "./classes";
import { KEC_HA_PREPARE_NOTE } from "./prepare";
import { KEC_HA_REACT_NOTE } from "./react";

export { KEC_HA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/haloalkanes-haloarenes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-ha-` here and `kecha-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_HA_NOTES: Record<string, SubtopicNote> = {
  "kec-ha-classes": KEC_HA_CLASSES_NOTE,
  "kec-ha-prepare": KEC_HA_PREPARE_NOTE,
  "kec-ha-react": KEC_HA_REACT_NOTE,
};

export const KEC_HA_SLUGS = Object.keys(KEC_HA_NOTES);
