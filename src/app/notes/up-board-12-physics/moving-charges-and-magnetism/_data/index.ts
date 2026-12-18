import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_MC_FORCE_NOTE } from "./force";
import { UP_PH_MC_BIOT_NOTE } from "./biot";
import { UP_PH_MC_AMPERE_NOTE } from "./ampere";
import { UP_PH_MC_PARALLEL_NOTE } from "./parallel";
import { UP_PH_MC_TORQUE_NOTE } from "./torque";
import { UP_PH_MC_GALVANOMETER_NOTE } from "./galvanometer";

export { UP_PH_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/moving-charges-and-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-mc-` here and `uppmc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_MC_NOTES: Record<string, SubtopicNote> = {
  "upp-mc-force": UP_PH_MC_FORCE_NOTE,
  "upp-mc-biot": UP_PH_MC_BIOT_NOTE,
  "upp-mc-ampere": UP_PH_MC_AMPERE_NOTE,
  "upp-mc-parallel": UP_PH_MC_PARALLEL_NOTE,
  "upp-mc-torque": UP_PH_MC_TORQUE_NOTE,
  "upp-mc-galvanometer": UP_PH_MC_GALVANOMETER_NOTE,
};

export const UP_PH_MC_SLUGS = Object.keys(UP_PH_MC_NOTES);
