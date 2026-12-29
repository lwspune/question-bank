import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_NU_ENERGY_NOTE } from "./energy";
import { KCP_NU_DECAY_NOTE } from "./decay";

export { KCP_NU_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/nuclei/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-nu-` here and `kcpnu-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_NU_NOTES: Record<string, SubtopicNote> = {
  "kcp-nu-energy": KCP_NU_ENERGY_NOTE,
  "kcp-nu-decay": KCP_NU_DECAY_NOTE,
};

export const KCP_NU_SLUGS = Object.keys(KCP_NU_NOTES);
