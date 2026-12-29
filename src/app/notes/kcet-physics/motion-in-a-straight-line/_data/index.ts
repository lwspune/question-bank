import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_SL_AVERAGE_NOTE } from "./average";
import { KCP_SL_ACCELERATION_NOTE } from "./acceleration";

export { KCP_SL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/motion-in-a-straight-line/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-sl-` here and `kcpsl-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_SL_NOTES: Record<string, SubtopicNote> = {
  "kcp-sl-average": KCP_SL_AVERAGE_NOTE,
  "kcp-sl-acceleration": KCP_SL_ACCELERATION_NOTE,
};

export const KCP_SL_SLUGS = Object.keys(KCP_SL_NOTES);
