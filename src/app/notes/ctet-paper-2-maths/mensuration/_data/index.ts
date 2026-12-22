import type { SubtopicNote } from "@/app/notes/_types";
import { C2_MA_ME_AREA_NOTE } from "./area";
import { C2_MA_ME_VOLUME_NOTE } from "./volume";

export { C2_MA_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-maths/mensuration/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2m-me-` here and `c2mme-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_MA_ME_NOTES: Record<string, SubtopicNote> = {
  "c2m-me-area": C2_MA_ME_AREA_NOTE,
  "c2m-me-volume": C2_MA_ME_VOLUME_NOTE,
};

export const C2_MA_ME_SLUGS = Object.keys(C2_MA_ME_NOTES);
