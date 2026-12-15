import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_CH_HA_HALOALKANES_NOTE } from "./haloalkanes";
import { CUET_CH_HA_HALOARENES_NOTE } from "./haloarenes";

export { CUET_CH_HA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-chemistry/haloalkanes-and-haloarenes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetc-ha-` here and `cuetcha-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/chemistry/haloalkanes-and-haloarenes.ts). Order matches `subtopicOrder`.
 */
export const CUET_CH_HA_NOTES: Record<string, SubtopicNote> = {
  "cuetc-ha-haloalkanes": CUET_CH_HA_HALOALKANES_NOTE,
  "cuetc-ha-haloarenes": CUET_CH_HA_HALOARENES_NOTE,
};

export const CUET_CH_HA_SLUGS = Object.keys(CUET_CH_HA_NOTES);
