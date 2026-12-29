import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_MC_SOURCES_NOTE } from "./sources";
import { KEP_MC_MOTION_NOTE } from "./motion";
import { KEP_MC_FORCES_NOTE } from "./forces";
import { KEP_MC_METER_NOTE } from "./meter";

export { KEP_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/moving-charges-and-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-mc-` here and `kepmc-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_MC_NOTES: Record<string, SubtopicNote> = {
  "kep-mc-sources": KEP_MC_SOURCES_NOTE,
  "kep-mc-motion": KEP_MC_MOTION_NOTE,
  "kep-mc-forces": KEP_MC_FORCES_NOTE,
  "kep-mc-meter": KEP_MC_METER_NOTE,
};

export const KEP_MC_SLUGS = Object.keys(KEP_MC_NOTES);
