import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_HI_TO_PAST_NOTE } from "./past";
import { SSC_HI_TO_TYPES_NOTE } from "./types";
import { SSC_HI_TO_DEVELOPMENT_NOTE } from "./development";
import { SSC_HI_TO_CONSERVATION_NOTE } from "./conservation";
import { SSC_HI_TO_CAREERS_NOTE } from "./careers";

export { SSC_HI_TO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-history/tourism-and-history/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssh-to-` here and `sshto-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_HI_TO_NOTES: Record<string, SubtopicNote> = {
  "ssh-to-past": SSC_HI_TO_PAST_NOTE,
  "ssh-to-types": SSC_HI_TO_TYPES_NOTE,
  "ssh-to-development": SSC_HI_TO_DEVELOPMENT_NOTE,
  "ssh-to-conservation": SSC_HI_TO_CONSERVATION_NOTE,
  "ssh-to-careers": SSC_HI_TO_CAREERS_NOTE,
};

export const SSC_HI_TO_SLUGS = Object.keys(SSC_HI_TO_NOTES);
