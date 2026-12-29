import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_OS_MOTION_NOTE } from "./motion";
import { KEP_OS_ENERGY_NOTE } from "./energy";
import { KEP_OS_SYSTEMS_NOTE } from "./systems";

export { KEP_OS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/oscillations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-os-` here and `kepos-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_OS_NOTES: Record<string, SubtopicNote> = {
  "kep-os-motion": KEP_OS_MOTION_NOTE,
  "kep-os-energy": KEP_OS_ENERGY_NOTE,
  "kep-os-systems": KEP_OS_SYSTEMS_NOTE,
};

export const KEP_OS_SLUGS = Object.keys(KEP_OS_NOTES);
