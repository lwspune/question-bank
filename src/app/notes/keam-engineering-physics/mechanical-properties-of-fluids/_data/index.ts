import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_FL_PRESSURE_NOTE } from "./pressure";
import { KEP_FL_FLOW_NOTE } from "./flow";
import { KEP_FL_VISCOSITY_NOTE } from "./viscosity";
import { KEP_FL_SURFACE_NOTE } from "./surface";

export { KEP_FL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/mechanical-properties-of-fluids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-fl-` here and `kepfl-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_FL_NOTES: Record<string, SubtopicNote> = {
  "kep-fl-pressure": KEP_FL_PRESSURE_NOTE,
  "kep-fl-flow": KEP_FL_FLOW_NOTE,
  "kep-fl-viscosity": KEP_FL_VISCOSITY_NOTE,
  "kep-fl-surface": KEP_FL_SURFACE_NOTE,
};

export const KEP_FL_SLUGS = Object.keys(KEP_FL_NOTES);
