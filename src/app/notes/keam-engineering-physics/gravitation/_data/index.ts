import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_GR_KEPLER_NOTE } from "./kepler";
import { KEP_GR_G_NOTE } from "./g";
import { KEP_GR_ENERGY_NOTE } from "./energy";

export { KEP_GR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/gravitation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-gr-` here and `kepgr-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_GR_NOTES: Record<string, SubtopicNote> = {
  "kep-gr-kepler": KEP_GR_KEPLER_NOTE,
  "kep-gr-g": KEP_GR_G_NOTE,
  "kep-gr-energy": KEP_GR_ENERGY_NOTE,
};

export const KEP_GR_SLUGS = Object.keys(KEP_GR_NOTES);
