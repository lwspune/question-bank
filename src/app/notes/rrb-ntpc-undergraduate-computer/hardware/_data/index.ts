import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_CHW_CPU_NOTE } from "./cpu";
import { RRU_CHW_MEMORY_NOTE } from "./memory";

export { RRU_HARDWARE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-computer/hardware/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-chw-` here and `rruchw-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/hardware.ts). Order matches `subtopicOrder`.
 */
export const RRU_HARDWARE_NOTES: Record<string, SubtopicNote> = {
  "rru-chw-cpu": RRU_CHW_CPU_NOTE,
  "rru-chw-memory": RRU_CHW_MEMORY_NOTE,
};

export const RRU_HARDWARE_SLUGS = Object.keys(RRU_HARDWARE_NOTES);
