import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_AI_PROTO_NOTE } from "./proto";
import { MT_SS_AI_HAND_NOTE } from "./hand";
import { MT_SS_AI_COLONIES_NOTE } from "./colonies";
import { MT_SS_AI_FACTORIES_NOTE } from "./factories";
import { MT_SS_AI_GROWTH_NOTE } from "./growth";

export { MT_SS_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/the-age-of-industrialisation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-ai-` here and `mtxai-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_AI_NOTES: Record<string, SubtopicNote> = {
  "mtx-ai-proto": MT_SS_AI_PROTO_NOTE,
  "mtx-ai-hand": MT_SS_AI_HAND_NOTE,
  "mtx-ai-colonies": MT_SS_AI_COLONIES_NOTE,
  "mtx-ai-factories": MT_SS_AI_FACTORIES_NOTE,
  "mtx-ai-growth": MT_SS_AI_GROWTH_NOTE,
};

export const MT_SS_AI_SLUGS = Object.keys(MT_SS_AI_NOTES);
