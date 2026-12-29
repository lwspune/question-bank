import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_BT_TERM_NOTE } from "./term";
import { KEM_BT_UNKNOWN_NOTE } from "./unknown";
import { KEM_BT_SUMS_NOTE } from "./sums";

export { KEM_BT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/binomial-theorem/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-bt-` here and `kembt-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_BT_NOTES: Record<string, SubtopicNote> = {
  "kem-bt-term": KEM_BT_TERM_NOTE,
  "kem-bt-unknown": KEM_BT_UNKNOWN_NOTE,
  "kem-bt-sums": KEM_BT_SUMS_NOTE,
};

export const KEM_BT_SLUGS = Object.keys(KEM_BT_NOTES);
