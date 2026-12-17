import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_HI_SP_TYPES_NOTE } from "./types";
import { SSC_HI_SP_GLOBALISATION_NOTE } from "./globalisation";
import { SSC_HI_SP_MATERIALS_NOTE } from "./materials";
import { SSC_HI_SP_HISTORY_NOTE } from "./history";
import { SSC_HI_SP_MOVIES_NOTE } from "./movies";
import { SSC_HI_SP_CAREERS_NOTE } from "./careers";

export { SSC_HI_SP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-history/sports-and-history/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssh-sp-` here and `sshsp-` on concept slugs.
 *
 * 6 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_HI_SP_NOTES: Record<string, SubtopicNote> = {
  "ssh-sp-types": SSC_HI_SP_TYPES_NOTE,
  "ssh-sp-globalisation": SSC_HI_SP_GLOBALISATION_NOTE,
  "ssh-sp-materials": SSC_HI_SP_MATERIALS_NOTE,
  "ssh-sp-history": SSC_HI_SP_HISTORY_NOTE,
  "ssh-sp-movies": SSC_HI_SP_MOVIES_NOTE,
  "ssh-sp-careers": SSC_HI_SP_CAREERS_NOTE,
};

export const SSC_HI_SP_SLUGS = Object.keys(SSC_HI_SP_NOTES);
