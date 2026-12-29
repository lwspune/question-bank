import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_LM_NEWTON_NOTE } from "./newton";
import { KCP_LM_FRICTION_NOTE } from "./friction";

export { KCP_LM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/laws-of-motion/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-lm-` here and `kcplm-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_LM_NOTES: Record<string, SubtopicNote> = {
  "kcp-lm-newton": KCP_LM_NEWTON_NOTE,
  "kcp-lm-friction": KCP_LM_FRICTION_NOTE,
};

export const KCP_LM_SLUGS = Object.keys(KCP_LM_NOTES);
