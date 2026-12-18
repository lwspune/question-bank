import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_SE_BANDS_NOTE } from "./bands";
import { UP_PH_SE_EXTRINSIC_NOTE } from "./extrinsic";
import { UP_PH_SE_JUNCTION_NOTE } from "./junction";
import { UP_PH_SE_RECTIFIER_NOTE } from "./rectifier";
import { UP_PH_SE_SPECIAL_NOTE } from "./special";

export { UP_PH_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/semiconductor-electronics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-se-` here and `uppse-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_SE_NOTES: Record<string, SubtopicNote> = {
  "upp-se-bands": UP_PH_SE_BANDS_NOTE,
  "upp-se-extrinsic": UP_PH_SE_EXTRINSIC_NOTE,
  "upp-se-junction": UP_PH_SE_JUNCTION_NOTE,
  "upp-se-rectifier": UP_PH_SE_RECTIFIER_NOTE,
  "upp-se-special": UP_PH_SE_SPECIAL_NOTE,
};

export const UP_PH_SE_SLUGS = Object.keys(UP_PH_SE_NOTES);
