import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_MC_FORCE_NOTE } from "./force";
import { BH_PH_MC_BIOT_NOTE } from "./biot";
import { BH_PH_MC_AMPERE_NOTE } from "./ampere";
import { BH_PH_MC_PARALLEL_NOTE } from "./parallel";
import { BH_PH_MC_TORQUE_NOTE } from "./torque";
import { BH_PH_MC_GALVANOMETER_NOTE } from "./galvanometer";

export { BH_PH_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/moving-charges-and-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-mc-` here and `bhpmc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_MC_NOTES: Record<string, SubtopicNote> = {
  "bhp-mc-force": BH_PH_MC_FORCE_NOTE,
  "bhp-mc-biot": BH_PH_MC_BIOT_NOTE,
  "bhp-mc-ampere": BH_PH_MC_AMPERE_NOTE,
  "bhp-mc-parallel": BH_PH_MC_PARALLEL_NOTE,
  "bhp-mc-torque": BH_PH_MC_TORQUE_NOTE,
  "bhp-mc-galvanometer": BH_PH_MC_GALVANOMETER_NOTE,
};

export const BH_PH_MC_SLUGS = Object.keys(BH_PH_MC_NOTES);
