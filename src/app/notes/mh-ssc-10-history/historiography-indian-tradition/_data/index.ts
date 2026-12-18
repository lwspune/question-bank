import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_HI_HI_TRADITION_NOTE } from "./tradition";
import { SSC_HI_HI_FRAMEWORKS_NOTE } from "./frameworks";

export { SSC_HI_HI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-history/historiography-indian-tradition/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssh-hi-` here and `sshhi-` on concept slugs.
 *
 * 2 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_HI_HI_NOTES: Record<string, SubtopicNote> = {
  "ssh-hi-tradition": SSC_HI_HI_TRADITION_NOTE,
  "ssh-hi-frameworks": SSC_HI_HI_FRAMEWORKS_NOTE,
};

export const SSC_HI_HI_SLUGS = Object.keys(SSC_HI_HI_NOTES);
