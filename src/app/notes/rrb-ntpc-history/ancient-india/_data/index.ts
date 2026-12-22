import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_HAN_EARLY_NOTE } from "./early";
import { RRB_HAN_MAURYA_NOTE } from "./maurya";
import { RRB_HAN_POSTMAURYA_NOTE } from "./postmaurya";
import { RRB_HAN_GUPTA_NOTE } from "./gupta";

export { RRB_ANCIENT_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-history/ancient-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-han-` here and `rrbhan-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/ancient-india.ts). Order matches `subtopicOrder`.
 */
export const RRB_ANCIENT_INDIA_NOTES: Record<string, SubtopicNote> = {
  "rrb-han-early": RRB_HAN_EARLY_NOTE,
  "rrb-han-maurya": RRB_HAN_MAURYA_NOTE,
  "rrb-han-postmaurya": RRB_HAN_POSTMAURYA_NOTE,
  "rrb-han-gupta": RRB_HAN_GUPTA_NOTE,
};

export const RRB_ANCIENT_INDIA_SLUGS = Object.keys(RRB_ANCIENT_INDIA_NOTES);
