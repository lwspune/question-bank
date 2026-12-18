import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_PS_EP_COMMISSION_NOTE } from "./commission";
import { SSC_PS_EP_FUNCTIONS_NOTE } from "./functions";
import { SSC_PS_EP_CONSTITUENCY_NOTE } from "./constituency";
import { SSC_PS_EP_CODE_NOTE } from "./code";
import { SSC_PS_EP_CONDUCT_NOTE } from "./conduct";
import { SSC_PS_EP_REFORMS_NOTE } from "./reforms";
import { SSC_PS_EP_TYPES_NOTE } from "./types";

export { SSC_PS_EP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-political-science/the-electoral-process/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssp-ep-` here and `sspep-` on concept slugs.
 *
 * 7 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_PS_EP_NOTES: Record<string, SubtopicNote> = {
  "ssp-ep-commission": SSC_PS_EP_COMMISSION_NOTE,
  "ssp-ep-functions": SSC_PS_EP_FUNCTIONS_NOTE,
  "ssp-ep-constituency": SSC_PS_EP_CONSTITUENCY_NOTE,
  "ssp-ep-code": SSC_PS_EP_CODE_NOTE,
  "ssp-ep-conduct": SSC_PS_EP_CONDUCT_NOTE,
  "ssp-ep-reforms": SSC_PS_EP_REFORMS_NOTE,
  "ssp-ep-types": SSC_PS_EP_TYPES_NOTE,
};

export const SSC_PS_EP_SLUGS = Object.keys(SSC_PS_EP_NOTES);
