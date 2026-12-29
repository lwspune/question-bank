import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_MC_CHARGES_NOTE } from "./charges";
import { KCP_MC_FIELDS_NOTE } from "./fields";
import { KCP_MC_GALVANOMETER_NOTE } from "./galvanometer";

export { KCP_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/moving-charges-and-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-mc-` here and `kcpmc-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_MC_NOTES: Record<string, SubtopicNote> = {
  "kcp-mc-charges": KCP_MC_CHARGES_NOTE,
  "kcp-mc-fields": KCP_MC_FIELDS_NOTE,
  "kcp-mc-galvanometer": KCP_MC_GALVANOMETER_NOTE,
};

export const KCP_MC_SLUGS = Object.keys(KCP_MC_NOTES);
