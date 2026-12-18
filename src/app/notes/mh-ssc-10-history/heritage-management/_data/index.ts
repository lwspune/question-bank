import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_HI_HM_SOURCES_NOTE } from "./sources";
import { SSC_HI_HM_MUSEUMS_NOTE } from "./museums";
import { SSC_HI_HM_LIBRARIES_NOTE } from "./libraries";
import { SSC_HI_HM_ENCYCLOPAEDIAS_NOTE } from "./encyclopaedias";

export { SSC_HI_HM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-history/heritage-management/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssh-hm-` here and `sshhm-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_HI_HM_NOTES: Record<string, SubtopicNote> = {
  "ssh-hm-sources": SSC_HI_HM_SOURCES_NOTE,
  "ssh-hm-museums": SSC_HI_HM_MUSEUMS_NOTE,
  "ssh-hm-libraries": SSC_HI_HM_LIBRARIES_NOTE,
  "ssh-hm-encyclopaedias": SSC_HI_HM_ENCYCLOPAEDIAS_NOTE,
};

export const SSC_HI_HM_SLUGS = Object.keys(SSC_HI_HM_NOTES);
