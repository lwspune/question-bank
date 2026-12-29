import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_HA_CLASSES_NOTE } from "./classes";
import { KCC_HA_REACTIONS_NOTE } from "./reactions";

export { KCC_HA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/haloalkanes-haloarenes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-ha-` here and `kccha-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_HA_NOTES: Record<string, SubtopicNote> = {
  "kcc-ha-classes": KCC_HA_CLASSES_NOTE,
  "kcc-ha-reactions": KCC_HA_REACTIONS_NOTE,
};

export const KCC_HA_SLUGS = Object.keys(KCC_HA_NOTES);
