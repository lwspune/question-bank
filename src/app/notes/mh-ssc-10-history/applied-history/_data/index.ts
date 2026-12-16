import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_HI_AH_WHAT_NOTE } from "./what";
import { SSC_HI_AH_RESEARCH_NOTE } from "./research";
import { SSC_HI_AH_PRESENT_NOTE } from "./present";
import { SSC_HI_AH_HERITAGE_NOTE } from "./heritage";
import { SSC_HI_AH_PROFESSIONS_NOTE } from "./professions";

export { SSC_HI_AH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-history/applied-history/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssh-ah-` here and `sshah-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_HI_AH_NOTES: Record<string, SubtopicNote> = {
  "ssh-ah-what": SSC_HI_AH_WHAT_NOTE,
  "ssh-ah-research": SSC_HI_AH_RESEARCH_NOTE,
  "ssh-ah-present": SSC_HI_AH_PRESENT_NOTE,
  "ssh-ah-heritage": SSC_HI_AH_HERITAGE_NOTE,
  "ssh-ah-professions": SSC_HI_AH_PROFESSIONS_NOTE,
};

export const SSC_HI_AH_SLUGS = Object.keys(SSC_HI_AH_NOTES);
