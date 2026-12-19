import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_EP_POTENTIAL_NOTE } from "./potential";
import { BH_PH_EP_EQUIPOTENTIAL_NOTE } from "./equipotential";
import { BH_PH_EP_SYSTEM_NOTE } from "./system";
import { BH_PH_EP_CONDUCTORS_NOTE } from "./conductors";
import { BH_PH_EP_CAPACITORS_NOTE } from "./capacitors";
import { BH_PH_EP_STORED_NOTE } from "./stored";

export { BH_PH_EP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/electrostatic-potential-and-capacitance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-ep-` here and `bhpep-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_EP_NOTES: Record<string, SubtopicNote> = {
  "bhp-ep-potential": BH_PH_EP_POTENTIAL_NOTE,
  "bhp-ep-equipotential": BH_PH_EP_EQUIPOTENTIAL_NOTE,
  "bhp-ep-system": BH_PH_EP_SYSTEM_NOTE,
  "bhp-ep-conductors": BH_PH_EP_CONDUCTORS_NOTE,
  "bhp-ep-capacitors": BH_PH_EP_CAPACITORS_NOTE,
  "bhp-ep-stored": BH_PH_EP_STORED_NOTE,
};

export const BH_PH_EP_SLUGS = Object.keys(BH_PH_EP_NOTES);
