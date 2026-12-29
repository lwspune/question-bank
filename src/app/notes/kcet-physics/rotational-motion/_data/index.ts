import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_RO_CENTRE_NOTE } from "./centre";
import { KCP_RO_ROTATION_NOTE } from "./rotation";

export { KCP_RO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/rotational-motion/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-ro-` here and `kcpro-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_RO_NOTES: Record<string, SubtopicNote> = {
  "kcp-ro-centre": KCP_RO_CENTRE_NOTE,
  "kcp-ro-rotation": KCP_RO_ROTATION_NOTE,
};

export const KCP_RO_SLUGS = Object.keys(KCP_RO_NOTES);
