import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_TG_COSINES_NOTE } from "./cosines";
import { KA_MA_TG_LINEFORM_NOTE } from "./lineform";
import { KA_MA_TG_ANGLE_NOTE } from "./angle";
import { KA_MA_TG_GAP_NOTE } from "./gap";

export { KA_MA_TG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/three-dimensional-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-tg-` here and `kamtg-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_TG_NOTES: Record<string, SubtopicNote> = {
  "kam-tg-cosines": KA_MA_TG_COSINES_NOTE,
  "kam-tg-lineform": KA_MA_TG_LINEFORM_NOTE,
  "kam-tg-angle": KA_MA_TG_ANGLE_NOTE,
  "kam-tg-gap": KA_MA_TG_GAP_NOTE,
};

export const KA_MA_TG_SLUGS = Object.keys(KA_MA_TG_NOTES);
