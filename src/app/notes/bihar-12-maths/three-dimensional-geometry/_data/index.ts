import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_TG_DC_NOTE } from "./dc";
import { BH_MA_TG_LINE_NOTE } from "./line";
import { BH_MA_TG_ANGLELINES_NOTE } from "./anglelines";
import { BH_MA_TG_PLANE_NOTE } from "./plane";
import { BH_MA_TG_ANGLEPLANES_NOTE } from "./angleplanes";
import { BH_MA_TG_LINEPLANE_NOTE } from "./lineplane";
import { BH_MA_TG_DISTANCE_NOTE } from "./distance";

export { BH_MA_TG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/three-dimensional-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-tg-` here and `bhmtg-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_TG_NOTES: Record<string, SubtopicNote> = {
  "bhm-tg-dc": BH_MA_TG_DC_NOTE,
  "bhm-tg-line": BH_MA_TG_LINE_NOTE,
  "bhm-tg-anglelines": BH_MA_TG_ANGLELINES_NOTE,
  "bhm-tg-plane": BH_MA_TG_PLANE_NOTE,
  "bhm-tg-angleplanes": BH_MA_TG_ANGLEPLANES_NOTE,
  "bhm-tg-lineplane": BH_MA_TG_LINEPLANE_NOTE,
  "bhm-tg-distance": BH_MA_TG_DISTANCE_NOTE,
};

export const BH_MA_TG_SLUGS = Object.keys(BH_MA_TG_NOTES);
