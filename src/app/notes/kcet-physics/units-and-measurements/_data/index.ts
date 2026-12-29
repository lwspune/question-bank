import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_UM_MEASURE_NOTE } from "./measure";
import { KCP_UM_DIMENSIONS_NOTE } from "./dimensions";

export { KCP_UM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/units-and-measurements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-um-` here and `kcpum-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_UM_NOTES: Record<string, SubtopicNote> = {
  "kcp-um-measure": KCP_UM_MEASURE_NOTE,
  "kcp-um-dimensions": KCP_UM_DIMENSIONS_NOTE,
};

export const KCP_UM_SLUGS = Object.keys(KCP_UM_NOTES);
