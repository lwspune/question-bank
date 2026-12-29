import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_MS_GRAPHS_NOTE } from "./graphs";
import { KEP_MS_AVERAGE_NOTE } from "./average";
import { KEP_MS_UNIFORM_NOTE } from "./uniform";

export { KEP_MS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/motion-in-a-straight-line/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-ms-` here and `kepms-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_MS_NOTES: Record<string, SubtopicNote> = {
  "kep-ms-graphs": KEP_MS_GRAPHS_NOTE,
  "kep-ms-average": KEP_MS_AVERAGE_NOTE,
  "kep-ms-uniform": KEP_MS_UNIFORM_NOTE,
};

export const KEP_MS_SLUGS = Object.keys(KEP_MS_NOTES);
