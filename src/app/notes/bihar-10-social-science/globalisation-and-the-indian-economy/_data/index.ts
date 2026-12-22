import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_GL_MEANING_NOTE } from "./meaning";
import { BT_SS_GL_FACTORS_NOTE } from "./factors";
import { BT_SS_GL_WTO_NOTE } from "./wto";
import { BT_SS_GL_IMPACT_NOTE } from "./impact";

export { BT_SS_GL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/globalisation-and-the-indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-gl-` here and `btxgl-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_GL_NOTES: Record<string, SubtopicNote> = {
  "btx-gl-meaning": BT_SS_GL_MEANING_NOTE,
  "btx-gl-factors": BT_SS_GL_FACTORS_NOTE,
  "btx-gl-wto": BT_SS_GL_WTO_NOTE,
  "btx-gl-impact": BT_SS_GL_IMPACT_NOTE,
};

export const BT_SS_GL_SLUGS = Object.keys(BT_SS_GL_NOTES);
