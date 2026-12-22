import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_EP_POTENTIAL_NOTE } from "./potential";
import { MP_PH_EP_EQUIPOTENTIAL_NOTE } from "./equipotential";
import { MP_PH_EP_CONDUCTORS_NOTE } from "./conductors";
import { MP_PH_EP_CAPACITORS_NOTE } from "./capacitors";

export { MP_PH_EP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/electrostatic-potential-and-capacitance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-ep-` here and `mppep-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_EP_NOTES: Record<string, SubtopicNote> = {
  "mpp-ep-potential": MP_PH_EP_POTENTIAL_NOTE,
  "mpp-ep-equipotential": MP_PH_EP_EQUIPOTENTIAL_NOTE,
  "mpp-ep-conductors": MP_PH_EP_CONDUCTORS_NOTE,
  "mpp-ep-capacitors": MP_PH_EP_CAPACITORS_NOTE,
};

export const MP_PH_EP_SLUGS = Object.keys(MP_PH_EP_NOTES);
