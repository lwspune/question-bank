import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_MC_FORCE_NOTE } from "./force";
import { CUET_PH_MC_FIELD_NOTE } from "./field";
import { CUET_PH_MC_LOOPS_NOTE } from "./loops";

export { CUET_PH_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/moving-charges-and-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-mc-` here and `cuetpmc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/moving-charges-and-magnetism.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_MC_NOTES: Record<string, SubtopicNote> = {
  "cuetp-mc-force": CUET_PH_MC_FORCE_NOTE,
  "cuetp-mc-field": CUET_PH_MC_FIELD_NOTE,
  "cuetp-mc-loops": CUET_PH_MC_LOOPS_NOTE,
};

export const CUET_PH_MC_SLUGS = Object.keys(CUET_PH_MC_NOTES);
