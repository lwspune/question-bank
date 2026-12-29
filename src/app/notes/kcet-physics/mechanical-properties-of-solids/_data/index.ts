import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_SO_ELASTICITY_NOTE } from "./elasticity";

export { KCP_SO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/mechanical-properties-of-solids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-so-` here and `kcpso-` on concept slugs.
 *
 * 1 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_SO_NOTES: Record<string, SubtopicNote> = {
  "kcp-so-elasticity": KCP_SO_ELASTICITY_NOTE,
};

export const KCP_SO_SLUGS = Object.keys(KCP_SO_NOTES);
