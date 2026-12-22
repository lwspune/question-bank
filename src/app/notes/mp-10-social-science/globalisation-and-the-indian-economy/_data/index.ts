import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_GL_PRODUCTION_NOTE } from "./production";
import { MT_SS_GL_INTERLINKING_NOTE } from "./interlinking";
import { MT_SS_GL_TRADE_NOTE } from "./trade";
import { MT_SS_GL_FACTORS_NOTE } from "./factors";
import { MT_SS_GL_WTO_NOTE } from "./wto";
import { MT_SS_GL_IMPACT_NOTE } from "./impact";

export { MT_SS_GL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/globalisation-and-the-indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-gl-` here and `mtxgl-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_GL_NOTES: Record<string, SubtopicNote> = {
  "mtx-gl-production": MT_SS_GL_PRODUCTION_NOTE,
  "mtx-gl-interlinking": MT_SS_GL_INTERLINKING_NOTE,
  "mtx-gl-trade": MT_SS_GL_TRADE_NOTE,
  "mtx-gl-factors": MT_SS_GL_FACTORS_NOTE,
  "mtx-gl-wto": MT_SS_GL_WTO_NOTE,
  "mtx-gl-impact": MT_SS_GL_IMPACT_NOTE,
};

export const MT_SS_GL_SLUGS = Object.keys(MT_SS_GL_NOTES);
