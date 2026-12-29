import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_DN_PHOTOELECTRIC_NOTE } from "./photoelectric";
import { KCP_DN_MATTER_WAVES_NOTE } from "./matter-waves";

export { KCP_DN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/dual-nature-of-radiation-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-dn-` here and `kcpdn-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_DN_NOTES: Record<string, SubtopicNote> = {
  "kcp-dn-photoelectric": KCP_DN_PHOTOELECTRIC_NOTE,
  "kcp-dn-matter-waves": KCP_DN_MATTER_WAVES_NOTE,
};

export const KCP_DN_SLUGS = Object.keys(KCP_DN_NOTES);
