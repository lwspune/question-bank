import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_WA_BASICS_NOTE } from "./basics";
import { KEP_WA_SPEED_NOTE } from "./speed";
import { KEP_WA_STANDING_NOTE } from "./standing";

export { KEP_WA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/waves/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-wa-` here and `kepwa-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_WA_NOTES: Record<string, SubtopicNote> = {
  "kep-wa-basics": KEP_WA_BASICS_NOTE,
  "kep-wa-speed": KEP_WA_SPEED_NOTE,
  "kep-wa-standing": KEP_WA_STANDING_NOTE,
};

export const KEP_WA_SLUGS = Object.keys(KEP_WA_NOTES);
