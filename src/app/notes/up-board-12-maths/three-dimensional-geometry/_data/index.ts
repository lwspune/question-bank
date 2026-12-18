import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_TG_DC_NOTE } from "./dc";
import { UP_MA_TG_LINE_NOTE } from "./line";
import { UP_MA_TG_ANGLE_NOTE } from "./angle";
import { UP_MA_TG_SD_NOTE } from "./sd";
import { UP_MA_TG_PLANE_NOTE } from "./plane";
import { UP_MA_TG_DISTANCE_NOTE } from "./distance";

export { UP_MA_TG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/three-dimensional-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-tg-` here and `upmtg-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_TG_NOTES: Record<string, SubtopicNote> = {
  "upm-tg-dc": UP_MA_TG_DC_NOTE,
  "upm-tg-line": UP_MA_TG_LINE_NOTE,
  "upm-tg-angle": UP_MA_TG_ANGLE_NOTE,
  "upm-tg-sd": UP_MA_TG_SD_NOTE,
  "upm-tg-plane": UP_MA_TG_PLANE_NOTE,
  "upm-tg-distance": UP_MA_TG_DISTANCE_NOTE,
};

export const UP_MA_TG_SLUGS = Object.keys(UP_MA_TG_NOTES);
