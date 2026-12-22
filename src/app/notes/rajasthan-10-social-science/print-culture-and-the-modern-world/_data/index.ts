import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_PC_EARLIEST_NOTE } from "./earliest";
import { RT_SS_PC_EUROPE_NOTE } from "./europe";
import { RT_SS_PC_NINETEENTH_NOTE } from "./nineteenth";
import { RT_SS_PC_INDIA_NOTE } from "./india";
import { RT_SS_PC_REFORM_NOTE } from "./reform";
import { RT_SS_PC_CENSORSHIP_NOTE } from "./censorship";

export { RT_SS_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/print-culture-and-the-modern-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-pc-` here and `rtxpc-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_PC_NOTES: Record<string, SubtopicNote> = {
  "rtx-pc-earliest": RT_SS_PC_EARLIEST_NOTE,
  "rtx-pc-europe": RT_SS_PC_EUROPE_NOTE,
  "rtx-pc-nineteenth": RT_SS_PC_NINETEENTH_NOTE,
  "rtx-pc-india": RT_SS_PC_INDIA_NOTE,
  "rtx-pc-reform": RT_SS_PC_REFORM_NOTE,
  "rtx-pc-censorship": RT_SS_PC_CENSORSHIP_NOTE,
};

export const RT_SS_PC_SLUGS = Object.keys(RT_SS_PC_NOTES);
