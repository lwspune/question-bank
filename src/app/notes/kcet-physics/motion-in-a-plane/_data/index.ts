import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_MP_VECTORS_NOTE } from "./vectors";
import { KCP_MP_MOTION_NOTE } from "./motion";

export { KCP_MP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/motion-in-a-plane/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-mp-` here and `kcpmp-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_MP_NOTES: Record<string, SubtopicNote> = {
  "kcp-mp-vectors": KCP_MP_VECTORS_NOTE,
  "kcp-mp-motion": KCP_MP_MOTION_NOTE,
};

export const KCP_MP_SLUGS = Object.keys(KCP_MP_NOTES);
