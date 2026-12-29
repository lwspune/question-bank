import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_SC_MATERIALS_NOTE } from "./materials";
import { KCP_SC_DEVICES_NOTE } from "./devices";

export { KCP_SC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/semiconductor-electronics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-sc-` here and `kcpsc-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_SC_NOTES: Record<string, SubtopicNote> = {
  "kcp-sc-materials": KCP_SC_MATERIALS_NOTE,
  "kcp-sc-devices": KCP_SC_DEVICES_NOTE,
};

export const KCP_SC_SLUGS = Object.keys(KCP_SC_NOTES);
