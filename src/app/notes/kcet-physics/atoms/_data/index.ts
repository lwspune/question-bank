import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_AT_ORBITS_NOTE } from "./orbits";
import { KCP_AT_ENERGY_NOTE } from "./energy";

export { KCP_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/atoms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-at-` here and `kcpat-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_AT_NOTES: Record<string, SubtopicNote> = {
  "kcp-at-orbits": KCP_AT_ORBITS_NOTE,
  "kcp-at-energy": KCP_AT_ENERGY_NOTE,
};

export const KCP_AT_SLUGS = Object.keys(KCP_AT_NOTES);
