import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_RY_REFLECTION_NOTE } from "./reflection";
import { KCP_RY_LENSES_NOTE } from "./lenses";
import { KCP_RY_PRISM_NOTE } from "./prism";

export { KCP_RY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/ray-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-ry-` here and `kcpry-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_RY_NOTES: Record<string, SubtopicNote> = {
  "kcp-ry-reflection": KCP_RY_REFLECTION_NOTE,
  "kcp-ry-lenses": KCP_RY_LENSES_NOTE,
  "kcp-ry-prism": KCP_RY_PRISM_NOTE,
};

export const KCP_RY_SLUGS = Object.keys(KCP_RY_NOTES);
