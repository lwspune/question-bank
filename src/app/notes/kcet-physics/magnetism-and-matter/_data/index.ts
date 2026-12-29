import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_MM_EARTH_NOTE } from "./earth";
import { KCP_MM_MATERIALS_NOTE } from "./materials";

export { KCP_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/magnetism-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-mm-` here and `kcpmm-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_MM_NOTES: Record<string, SubtopicNote> = {
  "kcp-mm-earth": KCP_MM_EARTH_NOTE,
  "kcp-mm-materials": KCP_MM_MATERIALS_NOTE,
};

export const KCP_MM_SLUGS = Object.keys(KCP_MM_NOTES);
