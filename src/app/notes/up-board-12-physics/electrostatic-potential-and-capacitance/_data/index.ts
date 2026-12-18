import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_EP_POTENTIAL_NOTE } from "./potential";
import { UP_PH_EP_EQUIPOTENTIAL_NOTE } from "./equipotential";
import { UP_PH_EP_ENERGY_NOTE } from "./energy";
import { UP_PH_EP_CONDUCTORS_NOTE } from "./conductors";
import { UP_PH_EP_CAPACITORS_NOTE } from "./capacitors";
import { UP_PH_EP_STORED_NOTE } from "./stored";

export { UP_PH_EP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/electrostatic-potential-and-capacitance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-ep-` here and `uppep-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_EP_NOTES: Record<string, SubtopicNote> = {
  "upp-ep-potential": UP_PH_EP_POTENTIAL_NOTE,
  "upp-ep-equipotential": UP_PH_EP_EQUIPOTENTIAL_NOTE,
  "upp-ep-energy": UP_PH_EP_ENERGY_NOTE,
  "upp-ep-conductors": UP_PH_EP_CONDUCTORS_NOTE,
  "upp-ep-capacitors": UP_PH_EP_CAPACITORS_NOTE,
  "upp-ep-stored": UP_PH_EP_STORED_NOTE,
};

export const UP_PH_EP_SLUGS = Object.keys(UP_PH_EP_NOTES);
