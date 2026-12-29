import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_WE_WORK_NOTE } from "./work";
import { KEP_WE_ENERGY_NOTE } from "./energy";
import { KEP_WE_POWER_NOTE } from "./power";

export { KEP_WE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/work-energy-and-power/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-we-` here and `kepwe-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_WE_NOTES: Record<string, SubtopicNote> = {
  "kep-we-work": KEP_WE_WORK_NOTE,
  "kep-we-energy": KEP_WE_ENERGY_NOTE,
  "kep-we-power": KEP_WE_POWER_NOTE,
};

export const KEP_WE_SLUGS = Object.keys(KEP_WE_NOTES);
