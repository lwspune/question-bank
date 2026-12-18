import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_PS_PP_CHARACTERISTICS_NOTE } from "./characteristics";
import { SSC_PS_PP_SYSTEMS_NOTE } from "./systems";
import { SSC_PS_PP_PARTIES_NOTE } from "./parties";

export { SSC_PS_PP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-political-science/political-parties/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssp-pp-` here and `ssppp-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_PS_PP_NOTES: Record<string, SubtopicNote> = {
  "ssp-pp-characteristics": SSC_PS_PP_CHARACTERISTICS_NOTE,
  "ssp-pp-systems": SSC_PS_PP_SYSTEMS_NOTE,
  "ssp-pp-parties": SSC_PS_PP_PARTIES_NOTE,
};

export const SSC_PS_PP_SLUGS = Object.keys(SSC_PS_PP_NOTES);
