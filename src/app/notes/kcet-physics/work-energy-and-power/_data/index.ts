import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_WE_WORK_NOTE } from "./work";
import { KCP_WE_ENERGY_NOTE } from "./energy";

export { KCP_WE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/work-energy-and-power/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-we-` here and `kcpwe-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_WE_NOTES: Record<string, SubtopicNote> = {
  "kcp-we-work": KCP_WE_WORK_NOTE,
  "kcp-we-energy": KCP_WE_ENERGY_NOTE,
};

export const KCP_WE_SLUGS = Object.keys(KCP_WE_NOTES);
