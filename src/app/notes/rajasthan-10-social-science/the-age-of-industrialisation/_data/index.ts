import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_AI_BEFORE_NOTE } from "./before";
import { RT_SS_AI_HAND_NOTE } from "./hand";
import { RT_SS_AI_COLONIES_NOTE } from "./colonies";
import { RT_SS_AI_FACTORIES_NOTE } from "./factories";

export { RT_SS_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/the-age-of-industrialisation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-ai-` here and `rtxai-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_AI_NOTES: Record<string, SubtopicNote> = {
  "rtx-ai-before": RT_SS_AI_BEFORE_NOTE,
  "rtx-ai-hand": RT_SS_AI_HAND_NOTE,
  "rtx-ai-colonies": RT_SS_AI_COLONIES_NOTE,
  "rtx-ai-factories": RT_SS_AI_FACTORIES_NOTE,
};

export const RT_SS_AI_SLUGS = Object.keys(RT_SS_AI_NOTES);
