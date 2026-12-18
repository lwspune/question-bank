import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S2_SH_ISSUES_NOTE } from "./issues";
import { SSC_S2_SH_ADDICTION_NOTE } from "./addiction";
import { SSC_S2_SH_DISEASE_NOTE } from "./disease";

export { SSC_S2_SH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-2/social-health/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss2-sh-` here and `ss2sh-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S2_SH_NOTES: Record<string, SubtopicNote> = {
  "ss2-sh-issues": SSC_S2_SH_ISSUES_NOTE,
  "ss2-sh-addiction": SSC_S2_SH_ADDICTION_NOTE,
  "ss2-sh-disease": SSC_S2_SH_DISEASE_NOTE,
};

export const SSC_S2_SH_SLUGS = Object.keys(SSC_S2_SH_NOTES);
