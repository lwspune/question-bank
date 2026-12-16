import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_HI_HW_MODERN_NOTE } from "./modern";
import { SSC_HI_HW_SCIENCE_NOTE } from "./science";
import { SSC_HI_HW_SCHOLARS_NOTE } from "./scholars";

export { SSC_HI_HW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-history/historiography-development-in-the-west/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssh-hw-` here and `sshhw-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_HI_HW_NOTES: Record<string, SubtopicNote> = {
  "ssh-hw-modern": SSC_HI_HW_MODERN_NOTE,
  "ssh-hw-science": SSC_HI_HW_SCIENCE_NOTE,
  "ssh-hw-scholars": SSC_HI_HW_SCHOLARS_NOTE,
};

export const SSC_HI_HW_SLUGS = Object.keys(SSC_HI_HW_NOTES);
