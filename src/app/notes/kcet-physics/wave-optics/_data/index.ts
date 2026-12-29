import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_WO_WAVEFRONTS_NOTE } from "./wavefronts";
import { KCP_WO_INTERFERENCE_NOTE } from "./interference";

export { KCP_WO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/wave-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-wo-` here and `kcpwo-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_WO_NOTES: Record<string, SubtopicNote> = {
  "kcp-wo-wavefronts": KCP_WO_WAVEFRONTS_NOTE,
  "kcp-wo-interference": KCP_WO_INTERFERENCE_NOTE,
};

export const KCP_WO_SLUGS = Object.keys(KCP_WO_NOTES);
