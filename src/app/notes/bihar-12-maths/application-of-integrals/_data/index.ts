import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_AI_AREA_NOTE } from "./area";

export { BH_MA_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/application-of-integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-ai-` here and `bhmai-` on concept slugs.
 *
 * 1 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_AI_NOTES: Record<string, SubtopicNote> = {
  "bhm-ai-area": BH_MA_AI_AREA_NOTE,
};

export const BH_MA_AI_SLUGS = Object.keys(BH_MA_AI_NOTES);
