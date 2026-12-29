import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_GR_GRAVITY_NOTE } from "./gravity";
import { KCP_GR_ORBITS_NOTE } from "./orbits";

export { KCP_GR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/gravitation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-gr-` here and `kcpgr-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_GR_NOTES: Record<string, SubtopicNote> = {
  "kcp-gr-gravity": KCP_GR_GRAVITY_NOTE,
  "kcp-gr-orbits": KCP_GR_ORBITS_NOTE,
};

export const KCP_GR_SLUGS = Object.keys(KCP_GR_NOTES);
