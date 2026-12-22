import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_MC_FORCE_NOTE } from "./force";
import { RJ_PH_MC_BIOT_NOTE } from "./biot";
import { RJ_PH_MC_AMPERE_NOTE } from "./ampere";
import { RJ_PH_MC_PARALLEL_NOTE } from "./parallel";
import { RJ_PH_MC_GALVANOMETER_NOTE } from "./galvanometer";

export { RJ_PH_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/moving-charges-and-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-mc-` here and `rjpmc-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_MC_NOTES: Record<string, SubtopicNote> = {
  "rjp-mc-force": RJ_PH_MC_FORCE_NOTE,
  "rjp-mc-biot": RJ_PH_MC_BIOT_NOTE,
  "rjp-mc-ampere": RJ_PH_MC_AMPERE_NOTE,
  "rjp-mc-parallel": RJ_PH_MC_PARALLEL_NOTE,
  "rjp-mc-galvanometer": RJ_PH_MC_GALVANOMETER_NOTE,
};

export const RJ_PH_MC_SLUGS = Object.keys(RJ_PH_MC_NOTES);
