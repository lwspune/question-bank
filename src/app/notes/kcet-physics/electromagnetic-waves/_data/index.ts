import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_EW_WAVES_NOTE } from "./waves";

export { KCP_EW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/electromagnetic-waves/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-ew-` here and `kcpew-` on concept slugs.
 *
 * 1 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_EW_NOTES: Record<string, SubtopicNote> = {
  "kcp-ew-waves": KCP_EW_WAVES_NOTE,
};

export const KCP_EW_SLUGS = Object.keys(KCP_EW_NOTES);
