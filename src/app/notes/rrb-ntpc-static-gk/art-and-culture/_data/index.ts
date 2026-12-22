import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_SAC_LANGUAGES_NOTE } from "./languages";

export { RRB_ART_AND_CULTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-static-gk/art-and-culture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-sac-` here and `rrbsac-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/art-and-culture.ts). Order matches `subtopicOrder`.
 */
export const RRB_ART_AND_CULTURE_NOTES: Record<string, SubtopicNote> = {
  "rrb-sac-languages": RRB_SAC_LANGUAGES_NOTE,
};

export const RRB_ART_AND_CULTURE_SLUGS = Object.keys(RRB_ART_AND_CULTURE_NOTES);
