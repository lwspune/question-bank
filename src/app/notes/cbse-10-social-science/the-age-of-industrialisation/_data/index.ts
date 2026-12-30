import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_AI_BEFORE_NOTE } from "./before";
import { CT_SS_AI_HAND_NOTE } from "./hand";
import { CT_SS_AI_COLONIES_NOTE } from "./colonies";
import { CT_SS_AI_FACTORIES_NOTE } from "./factories";
import { CT_SS_AI_GROWTH_NOTE } from "./growth";
import { CT_SS_AI_MARKET_NOTE } from "./market";

export { CT_SS_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/the-age-of-industrialisation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-ai-` here and `ctxai-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_AI_NOTES: Record<string, SubtopicNote> = {
  "ctx-ai-before": CT_SS_AI_BEFORE_NOTE,
  "ctx-ai-hand": CT_SS_AI_HAND_NOTE,
  "ctx-ai-colonies": CT_SS_AI_COLONIES_NOTE,
  "ctx-ai-factories": CT_SS_AI_FACTORIES_NOTE,
  "ctx-ai-growth": CT_SS_AI_GROWTH_NOTE,
  "ctx-ai-market": CT_SS_AI_MARKET_NOTE,
};

export const CT_SS_AI_SLUGS = Object.keys(CT_SS_AI_NOTES);
