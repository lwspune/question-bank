import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_LM_NEWTON_NOTE } from "./newton";
import { KEP_LM_IMPULSE_NOTE } from "./impulse";
import { KEP_LM_LIFTS_NOTE } from "./lifts";
import { KEP_LM_FRICTION_NOTE } from "./friction";

export { KEP_LM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/laws-of-motion/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-lm-` here and `keplm-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_LM_NOTES: Record<string, SubtopicNote> = {
  "kep-lm-newton": KEP_LM_NEWTON_NOTE,
  "kep-lm-impulse": KEP_LM_IMPULSE_NOTE,
  "kep-lm-lifts": KEP_LM_LIFTS_NOTE,
  "kep-lm-friction": KEP_LM_FRICTION_NOTE,
};

export const KEP_LM_SLUGS = Object.keys(KEP_LM_NOTES);
