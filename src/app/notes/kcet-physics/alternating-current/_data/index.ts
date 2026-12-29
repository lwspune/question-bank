import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_AC_CIRCUITS_NOTE } from "./circuits";
import { KCP_AC_RESONANCE_NOTE } from "./resonance";

export { KCP_AC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/alternating-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-ac-` here and `kcpac-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_AC_NOTES: Record<string, SubtopicNote> = {
  "kcp-ac-circuits": KCP_AC_CIRCUITS_NOTE,
  "kcp-ac-resonance": KCP_AC_RESONANCE_NOTE,
};

export const KCP_AC_SLUGS = Object.keys(KCP_AC_NOTES);
