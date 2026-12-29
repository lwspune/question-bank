import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_SL_EQUATION_NOTE } from "./equation";
import { KEM_SL_FORMS_NOTE } from "./forms";
import { KEM_SL_PARALLEL_NOTE } from "./parallel";
import { KEM_SL_DISTANCE_NOTE } from "./distance";

export { KEM_SL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/straight-lines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-sl-` here and `kemsl-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_SL_NOTES: Record<string, SubtopicNote> = {
  "kem-sl-equation": KEM_SL_EQUATION_NOTE,
  "kem-sl-forms": KEM_SL_FORMS_NOTE,
  "kem-sl-parallel": KEM_SL_PARALLEL_NOTE,
  "kem-sl-distance": KEM_SL_DISTANCE_NOTE,
};

export const KEM_SL_SLUGS = Object.keys(KEM_SL_NOTES);
