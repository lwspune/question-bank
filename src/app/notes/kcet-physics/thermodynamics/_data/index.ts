import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_TD_PROCESSES_NOTE } from "./processes";
import { KCP_TD_SECOND_NOTE } from "./second";

export { KCP_TD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/thermodynamics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-td-` here and `kcptd-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_TD_NOTES: Record<string, SubtopicNote> = {
  "kcp-td-processes": KCP_TD_PROCESSES_NOTE,
  "kcp-td-second": KCP_TD_SECOND_NOTE,
};

export const KCP_TD_SLUGS = Object.keys(KCP_TD_NOTES);
