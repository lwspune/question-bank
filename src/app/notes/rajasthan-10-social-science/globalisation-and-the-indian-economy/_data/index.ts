import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_GL_PRODUCTION_NOTE } from "./production";
import { RT_SS_GL_INTERLINKING_NOTE } from "./interlinking";
import { RT_SS_GL_TRADE_NOTE } from "./trade";
import { RT_SS_GL_FACTORS_NOTE } from "./factors";
import { RT_SS_GL_WTO_NOTE } from "./wto";
import { RT_SS_GL_FAIR_NOTE } from "./fair";

export { RT_SS_GL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/globalisation-and-the-indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-gl-` here and `rtxgl-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_GL_NOTES: Record<string, SubtopicNote> = {
  "rtx-gl-production": RT_SS_GL_PRODUCTION_NOTE,
  "rtx-gl-interlinking": RT_SS_GL_INTERLINKING_NOTE,
  "rtx-gl-trade": RT_SS_GL_TRADE_NOTE,
  "rtx-gl-factors": RT_SS_GL_FACTORS_NOTE,
  "rtx-gl-wto": RT_SS_GL_WTO_NOTE,
  "rtx-gl-fair": RT_SS_GL_FAIR_NOTE,
};

export const RT_SS_GL_SLUGS = Object.keys(RT_SS_GL_NOTES);
