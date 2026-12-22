import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_SE_BANDS_NOTE } from "./bands";
import { KA_PH_SE_DOPING_NOTE } from "./doping";
import { KA_PH_SE_RECTIFIER_NOTE } from "./rectifier";

export { KA_PH_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/semiconductor-electronics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-se-` here and `kapse-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_SE_NOTES: Record<string, SubtopicNote> = {
  "kap-se-bands": KA_PH_SE_BANDS_NOTE,
  "kap-se-doping": KA_PH_SE_DOPING_NOTE,
  "kap-se-rectifier": KA_PH_SE_RECTIFIER_NOTE,
};

export const KA_PH_SE_SLUGS = Object.keys(KA_PH_SE_NOTES);
