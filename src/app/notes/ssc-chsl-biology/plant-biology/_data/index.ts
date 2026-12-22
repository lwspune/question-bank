import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_BPB_PLANTS_NOTE } from "./plants";

export { CHSL_PLANT_BIOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-biology/plant-biology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-bpb-` here and `chslbpb-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/plant-biology.ts). Order matches `subtopicOrder`.
 */
export const CHSL_PLANT_BIOLOGY_NOTES: Record<string, SubtopicNote> = {
  "chsl-bpb-plants": CHSL_BPB_PLANTS_NOTE,
};

export const CHSL_PLANT_BIOLOGY_SLUGS = Object.keys(CHSL_PLANT_BIOLOGY_NOTES);
