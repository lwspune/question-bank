import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_FL_FLOW_NOTE } from "./flow";
import { KCP_FL_VISCOSITY_NOTE } from "./viscosity";

export { KCP_FL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/mechanical-properties-of-fluids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-fl-` here and `kcpfl-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_FL_NOTES: Record<string, SubtopicNote> = {
  "kcp-fl-flow": KCP_FL_FLOW_NOTE,
  "kcp-fl-viscosity": KCP_FL_VISCOSITY_NOTE,
};

export const KCP_FL_SLUGS = Object.keys(KCP_FL_NOTES);
