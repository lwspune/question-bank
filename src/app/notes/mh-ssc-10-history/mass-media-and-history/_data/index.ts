import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_HI_MM_INTRODUCTION_NOTE } from "./introduction";
import { SSC_HI_MM_HISTORY_NOTE } from "./history";
import { SSC_HI_MM_MEDIA_NOTE } from "./media";
import { SSC_HI_MM_NEED_NOTE } from "./need";
import { SSC_HI_MM_CRITICAL_NOTE } from "./critical";
import { SSC_HI_MM_CAREERS_NOTE } from "./careers";

export { SSC_HI_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-history/mass-media-and-history/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssh-mm-` here and `sshmm-` on concept slugs.
 *
 * 6 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_HI_MM_NOTES: Record<string, SubtopicNote> = {
  "ssh-mm-introduction": SSC_HI_MM_INTRODUCTION_NOTE,
  "ssh-mm-history": SSC_HI_MM_HISTORY_NOTE,
  "ssh-mm-media": SSC_HI_MM_MEDIA_NOTE,
  "ssh-mm-need": SSC_HI_MM_NEED_NOTE,
  "ssh-mm-critical": SSC_HI_MM_CRITICAL_NOTE,
  "ssh-mm-careers": SSC_HI_MM_CAREERS_NOTE,
};

export const SSC_HI_MM_SLUGS = Object.keys(SSC_HI_MM_NOTES);
