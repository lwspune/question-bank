import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_AI_PROBLEMS_NOTE } from "./problems";
import { KT_SS_AI_INTEGRATION_NOTE } from "./integration";

export { KT_SS_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/india-after-independence/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-ai-` here and `ktxai-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_AI_NOTES: Record<string, SubtopicNote> = {
  "ktx-ai-problems": KT_SS_AI_PROBLEMS_NOTE,
  "ktx-ai-integration": KT_SS_AI_INTEGRATION_NOTE,
};

export const KT_SS_AI_SLUGS = Object.keys(KT_SS_AI_NOTES);
