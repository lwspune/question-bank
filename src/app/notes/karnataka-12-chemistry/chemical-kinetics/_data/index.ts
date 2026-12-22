import type { SubtopicNote } from "@/app/notes/_types";
import { KA_CH_CK_RATE_NOTE } from "./rate";
import { KA_CH_CK_FACTORS_NOTE } from "./factors";
import { KA_CH_CK_INTEGRATED_NOTE } from "./integrated";
import { KA_CH_CK_TEMPERATURE_NOTE } from "./temperature";
import { KA_CH_CK_COLLISION_NOTE } from "./collision";

export { KA_CH_CK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-chemistry/chemical-kinetics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kac-ck-` here and `kacck-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_CH_CK_NOTES: Record<string, SubtopicNote> = {
  "kac-ck-rate": KA_CH_CK_RATE_NOTE,
  "kac-ck-factors": KA_CH_CK_FACTORS_NOTE,
  "kac-ck-integrated": KA_CH_CK_INTEGRATED_NOTE,
  "kac-ck-temperature": KA_CH_CK_TEMPERATURE_NOTE,
  "kac-ck-collision": KA_CH_CK_COLLISION_NOTE,
};

export const KA_CH_CK_SLUGS = Object.keys(KA_CH_CK_NOTES);
