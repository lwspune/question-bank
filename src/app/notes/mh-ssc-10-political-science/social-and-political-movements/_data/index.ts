import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_PS_SM_WHY_NOTE } from "./why";
import { SSC_PS_SM_TRIBAL_NOTE } from "./tribal";
import { SSC_PS_SM_FARMERS_NOTE } from "./farmers";
import { SSC_PS_SM_TYPES_NOTE } from "./types";

export { SSC_PS_SM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-political-science/social-and-political-movements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssp-sm-` here and `sspsm-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_PS_SM_NOTES: Record<string, SubtopicNote> = {
  "ssp-sm-why": SSC_PS_SM_WHY_NOTE,
  "ssp-sm-tribal": SSC_PS_SM_TRIBAL_NOTE,
  "ssp-sm-farmers": SSC_PS_SM_FARMERS_NOTE,
  "ssp-sm-types": SSC_PS_SM_TYPES_NOTE,
};

export const SSC_PS_SM_SLUGS = Object.keys(SSC_PS_SM_NOTES);
