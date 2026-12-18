import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_HI_EN_NEED_NOTE } from "./need";
import { SSC_HI_EN_FOLK_NOTE } from "./folk";
import { SSC_HI_EN_THEATRE_NOTE } from "./theatre";
import { SSC_HI_EN_FILM_NOTE } from "./film";
import { SSC_HI_EN_CAREERS_NOTE } from "./careers";

export { SSC_HI_EN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-history/entertainment-and-history/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssh-en-` here and `sshen-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_HI_EN_NOTES: Record<string, SubtopicNote> = {
  "ssh-en-need": SSC_HI_EN_NEED_NOTE,
  "ssh-en-folk": SSC_HI_EN_FOLK_NOTE,
  "ssh-en-theatre": SSC_HI_EN_THEATRE_NOTE,
  "ssh-en-film": SSC_HI_EN_FILM_NOTE,
  "ssh-en-careers": SSC_HI_EN_CAREERS_NOTE,
};

export const SSC_HI_EN_SLUGS = Object.keys(SSC_HI_EN_NOTES);
