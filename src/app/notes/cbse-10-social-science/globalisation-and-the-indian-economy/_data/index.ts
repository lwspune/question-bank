import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_GL_PRODUCTION_NOTE } from "./production";
import { CT_SS_GL_INTERLINKING_NOTE } from "./interlinking";
import { CT_SS_GL_TRADE_NOTE } from "./trade";
import { CT_SS_GL_MEANING_NOTE } from "./meaning";
import { CT_SS_GL_FACTORS_NOTE } from "./factors";
import { CT_SS_GL_WTO_NOTE } from "./wto";
import { CT_SS_GL_IMPACT_NOTE } from "./impact";
import { CT_SS_GL_FAIR_NOTE } from "./fair";

export { CT_SS_GL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/globalisation-and-the-indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-gl-` here and `ctxgl-` on concept slugs.
 *
 * 8 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_GL_NOTES: Record<string, SubtopicNote> = {
  "ctx-gl-production": CT_SS_GL_PRODUCTION_NOTE,
  "ctx-gl-interlinking": CT_SS_GL_INTERLINKING_NOTE,
  "ctx-gl-trade": CT_SS_GL_TRADE_NOTE,
  "ctx-gl-meaning": CT_SS_GL_MEANING_NOTE,
  "ctx-gl-factors": CT_SS_GL_FACTORS_NOTE,
  "ctx-gl-wto": CT_SS_GL_WTO_NOTE,
  "ctx-gl-impact": CT_SS_GL_IMPACT_NOTE,
  "ctx-gl-fair": CT_SS_GL_FAIR_NOTE,
};

export const CT_SS_GL_SLUGS = Object.keys(CT_SS_GL_NOTES);
