import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_EP_POTENTIAL_NOTE } from "./potential";
import { RJ_PH_EP_EQUIPOTENTIAL_NOTE } from "./equipotential";
import { RJ_PH_EP_SYSTEM_NOTE } from "./system";
import { RJ_PH_EP_CONDUCTORS_NOTE } from "./conductors";
import { RJ_PH_EP_CAPACITORS_NOTE } from "./capacitors";
import { RJ_PH_EP_STORED_NOTE } from "./stored";

export { RJ_PH_EP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/electrostatic-potential-and-capacitance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-ep-` here and `rjpep-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_EP_NOTES: Record<string, SubtopicNote> = {
  "rjp-ep-potential": RJ_PH_EP_POTENTIAL_NOTE,
  "rjp-ep-equipotential": RJ_PH_EP_EQUIPOTENTIAL_NOTE,
  "rjp-ep-system": RJ_PH_EP_SYSTEM_NOTE,
  "rjp-ep-conductors": RJ_PH_EP_CONDUCTORS_NOTE,
  "rjp-ep-capacitors": RJ_PH_EP_CAPACITORS_NOTE,
  "rjp-ep-stored": RJ_PH_EP_STORED_NOTE,
};

export const RJ_PH_EP_SLUGS = Object.keys(RJ_PH_EP_NOTES);
