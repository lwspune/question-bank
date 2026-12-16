import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_HI_IA_ART_NOTE } from "./art";
import { SSC_HI_IA_VISUAL_NOTE } from "./visual";
import { SSC_HI_IA_PERFORMING_NOTE } from "./performing";
import { SSC_HI_IA_CAREERS_NOTE } from "./careers";

export { SSC_HI_IA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-history/history-of-indian-arts/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssh-ia-` here and `sshia-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_HI_IA_NOTES: Record<string, SubtopicNote> = {
  "ssh-ia-art": SSC_HI_IA_ART_NOTE,
  "ssh-ia-visual": SSC_HI_IA_VISUAL_NOTE,
  "ssh-ia-performing": SSC_HI_IA_PERFORMING_NOTE,
  "ssh-ia-careers": SSC_HI_IA_CAREERS_NOTE,
};

export const SSC_HI_IA_SLUGS = Object.keys(SSC_HI_IA_NOTES);
