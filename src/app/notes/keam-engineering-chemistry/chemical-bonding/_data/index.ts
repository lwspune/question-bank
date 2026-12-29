import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_CB_LEWIS_NOTE } from "./lewis";
import { KEC_CB_SHAPE_NOTE } from "./shape";
import { KEC_CB_MO_NOTE } from "./mo";

export { KEC_CB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/chemical-bonding/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-cb-` here and `keccb-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_CB_NOTES: Record<string, SubtopicNote> = {
  "kec-cb-lewis": KEC_CB_LEWIS_NOTE,
  "kec-cb-shape": KEC_CB_SHAPE_NOTE,
  "kec-cb-mo": KEC_CB_MO_NOTE,
};

export const KEC_CB_SLUGS = Object.keys(KEC_CB_NOTES);
