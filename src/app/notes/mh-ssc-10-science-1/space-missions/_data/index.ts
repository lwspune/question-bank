import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S1_SM_SATELLITES_NOTE } from "./satellites";
import { SSC_S1_SM_LAUNCH_NOTE } from "./launch";
import { SSC_S1_SM_MISSIONS_NOTE } from "./missions";

export { SSC_S1_SM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-1/space-missions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss1-sm-` here and `ss1sm-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S1_SM_NOTES: Record<string, SubtopicNote> = {
  "ss1-sm-satellites": SSC_S1_SM_SATELLITES_NOTE,
  "ss1-sm-launch": SSC_S1_SM_LAUNCH_NOTE,
  "ss1-sm-missions": SSC_S1_SM_MISSIONS_NOTE,
};

export const SSC_S1_SM_SLUGS = Object.keys(SSC_S1_SM_NOTES);
