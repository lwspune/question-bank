import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_PC_ARRANGEMENTS_NOTE } from "./arrangements";
import { KCM_PC_SELECTIONS_NOTE } from "./selections";

export { KCM_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/permutations-and-combinations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-pc-` here and `kcmpc-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_PC_NOTES: Record<string, SubtopicNote> = {
  "kcm-pc-arrangements": KCM_PC_ARRANGEMENTS_NOTE,
  "kcm-pc-selections": KCM_PC_SELECTIONS_NOTE,
};

export const KCM_PC_SLUGS = Object.keys(KCM_PC_NOTES);
