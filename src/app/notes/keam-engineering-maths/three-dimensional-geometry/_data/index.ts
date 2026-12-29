import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_TD_DIRECTION_NOTE } from "./direction";
import { KEM_TD_LINE_NOTE } from "./line";
import { KEM_TD_ANGLE_NOTE } from "./angle";
import { KEM_TD_MEET_NOTE } from "./meet";

export { KEM_TD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/three-dimensional-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-td-` here and `kemtd-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_TD_NOTES: Record<string, SubtopicNote> = {
  "kem-td-direction": KEM_TD_DIRECTION_NOTE,
  "kem-td-line": KEM_TD_LINE_NOTE,
  "kem-td-angle": KEM_TD_ANGLE_NOTE,
  "kem-td-meet": KEM_TD_MEET_NOTE,
};

export const KEM_TD_SLUGS = Object.keys(KEM_TD_NOTES);
