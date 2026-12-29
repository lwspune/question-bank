import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_CE_CURRENT_NOTE } from "./current";
import { KCP_CE_RESISTANCE_NOTE } from "./resistance";
import { KCP_CE_CIRCUITS_NOTE } from "./circuits";

export { KCP_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/current-electricity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-ce-` here and `kcpce-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_CE_NOTES: Record<string, SubtopicNote> = {
  "kcp-ce-current": KCP_CE_CURRENT_NOTE,
  "kcp-ce-resistance": KCP_CE_RESISTANCE_NOTE,
  "kcp-ce-circuits": KCP_CE_CIRCUITS_NOTE,
};

export const KCP_CE_SLUGS = Object.keys(KCP_CE_NOTES);
