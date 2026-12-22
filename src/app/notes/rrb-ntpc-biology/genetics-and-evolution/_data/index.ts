import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_GE_HEREDITY_NOTE } from "./heredity";

export { RRB_GENETICS_AND_EVOLUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-biology/genetics-and-evolution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ge-` here and `rrbge-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/genetics-and-evolution.ts). Order matches `subtopicOrder`.
 */
export const RRB_GENETICS_AND_EVOLUTION_NOTES: Record<string, SubtopicNote> = {
  "rrb-ge-heredity": RRB_GE_HEREDITY_NOTE,
};

export const RRB_GENETICS_AND_EVOLUTION_SLUGS = Object.keys(RRB_GENETICS_AND_EVOLUTION_NOTES);
