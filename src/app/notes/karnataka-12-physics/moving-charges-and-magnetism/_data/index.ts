import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_MC_FORCE_NOTE } from "./force";
import { KA_PH_MC_BIOT_NOTE } from "./biot";
import { KA_PH_MC_AMPERE_NOTE } from "./ampere";
import { KA_PH_MC_PARALLEL_NOTE } from "./parallel";
import { KA_PH_MC_TORQUE_NOTE } from "./torque";
import { KA_PH_MC_GALVANOMETER_NOTE } from "./galvanometer";

export { KA_PH_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/moving-charges-and-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-mc-` here and `kapmc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_MC_NOTES: Record<string, SubtopicNote> = {
  "kap-mc-force": KA_PH_MC_FORCE_NOTE,
  "kap-mc-biot": KA_PH_MC_BIOT_NOTE,
  "kap-mc-ampere": KA_PH_MC_AMPERE_NOTE,
  "kap-mc-parallel": KA_PH_MC_PARALLEL_NOTE,
  "kap-mc-torque": KA_PH_MC_TORQUE_NOTE,
  "kap-mc-galvanometer": KA_PH_MC_GALVANOMETER_NOTE,
};

export const KA_PH_MC_SLUGS = Object.keys(KA_PH_MC_NOTES);
