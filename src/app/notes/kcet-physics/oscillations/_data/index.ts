import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_OS_SHM_NOTE } from "./shm";

export { KCP_OS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/oscillations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-os-` here and `kcpos-` on concept slugs.
 *
 * 1 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_OS_NOTES: Record<string, SubtopicNote> = {
  "kcp-os-shm": KCP_OS_SHM_NOTE,
};

export const KCP_OS_SLUGS = Object.keys(KCP_OS_NOTES);
