import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_PR_COUNTING_NOTE } from "./counting";
import { KEM_PR_EVENTS_NOTE } from "./events";
import { KEM_PR_CONDITIONAL_NOTE } from "./conditional";

export { KEM_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-pr-` here and `kempr-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_PR_NOTES: Record<string, SubtopicNote> = {
  "kem-pr-counting": KEM_PR_COUNTING_NOTE,
  "kem-pr-events": KEM_PR_EVENTS_NOTE,
  "kem-pr-conditional": KEM_PR_CONDITIONAL_NOTE,
};

export const KEM_PR_SLUGS = Object.keys(KEM_PR_NOTES);
