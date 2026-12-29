import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_EI_FLUX_NOTE } from "./flux";
import { KCP_EI_MOTIONAL_NOTE } from "./motional";

export { KCP_EI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/electromagnetic-induction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-ei-` here and `kcpei-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_EI_NOTES: Record<string, SubtopicNote> = {
  "kcp-ei-flux": KCP_EI_FLUX_NOTE,
  "kcp-ei-motional": KCP_EI_MOTIONAL_NOTE,
};

export const KCP_EI_SLUGS = Object.keys(KCP_EI_NOTES);
