import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_CHW_PARTS_NOTE } from "./parts";

export { RRB_HARDWARE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-computer/hardware/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-chw-` here and `rrbchw-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/hardware.ts). Order matches `subtopicOrder`.
 */
export const RRB_HARDWARE_NOTES: Record<string, SubtopicNote> = {
  "rrb-chw-parts": RRB_CHW_PARTS_NOTE,
};

export const RRB_HARDWARE_SLUGS = Object.keys(RRB_HARDWARE_NOTES);
