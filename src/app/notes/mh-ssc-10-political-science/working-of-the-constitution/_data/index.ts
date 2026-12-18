import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_PS_WC_MATURITY_NOTE } from "./maturity";
import { SSC_PS_WC_VOTE_NOTE } from "./vote";
import { SSC_PS_WC_DECENTRALISATION_NOTE } from "./decentralisation";
import { SSC_PS_WC_RTI_NOTE } from "./rti";
import { SSC_PS_WC_JUSTICE_NOTE } from "./justice";
import { SSC_PS_WC_JUDICIARY_NOTE } from "./judiciary";

export { SSC_PS_WC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-political-science/working-of-the-constitution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssp-wc-` here and `sspwc-` on concept slugs.
 *
 * 6 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_PS_WC_NOTES: Record<string, SubtopicNote> = {
  "ssp-wc-maturity": SSC_PS_WC_MATURITY_NOTE,
  "ssp-wc-vote": SSC_PS_WC_VOTE_NOTE,
  "ssp-wc-decentralisation": SSC_PS_WC_DECENTRALISATION_NOTE,
  "ssp-wc-rti": SSC_PS_WC_RTI_NOTE,
  "ssp-wc-justice": SSC_PS_WC_JUSTICE_NOTE,
  "ssp-wc-judiciary": SSC_PS_WC_JUDICIARY_NOTE,
};

export const SSC_PS_WC_SLUGS = Object.keys(SSC_PS_WC_NOTES);
