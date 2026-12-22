import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_SE_BANDS_NOTE } from "./bands";
import { MP_PH_SE_DOPING_NOTE } from "./doping";
import { MP_PH_SE_JUNCTION_NOTE } from "./junction";
import { MP_PH_SE_RECTIFIER_NOTE } from "./rectifier";

export { MP_PH_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/semiconductor-electronics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-se-` here and `mppse-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_SE_NOTES: Record<string, SubtopicNote> = {
  "mpp-se-bands": MP_PH_SE_BANDS_NOTE,
  "mpp-se-doping": MP_PH_SE_DOPING_NOTE,
  "mpp-se-junction": MP_PH_SE_JUNCTION_NOTE,
  "mpp-se-rectifier": MP_PH_SE_RECTIFIER_NOTE,
};

export const MP_PH_SE_SLUGS = Object.keys(MP_PH_SE_NOTES);
