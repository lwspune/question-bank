import type { SubtopicNote } from "@/app/notes/_types";
import { MP_CH_CK_RATE_NOTE } from "./rate";
import { MP_CH_CK_FACTORS_NOTE } from "./factors";
import { MP_CH_CK_INTEGRATED_NOTE } from "./integrated";
import { MP_CH_CK_TEMPERATURE_NOTE } from "./temperature";
import { MP_CH_CK_COLLISION_NOTE } from "./collision";

export { MP_CH_CK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-chemistry/chemical-kinetics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpc-ck-` here and `mpcck-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_CH_CK_NOTES: Record<string, SubtopicNote> = {
  "mpc-ck-rate": MP_CH_CK_RATE_NOTE,
  "mpc-ck-factors": MP_CH_CK_FACTORS_NOTE,
  "mpc-ck-integrated": MP_CH_CK_INTEGRATED_NOTE,
  "mpc-ck-temperature": MP_CH_CK_TEMPERATURE_NOTE,
  "mpc-ck-collision": MP_CH_CK_COLLISION_NOTE,
};

export const MP_CH_CK_SLUGS = Object.keys(MP_CH_CK_NOTES);
