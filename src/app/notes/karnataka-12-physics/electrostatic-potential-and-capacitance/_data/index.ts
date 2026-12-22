import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_EP_POTENTIAL_NOTE } from "./potential";
import { KA_PH_EP_EQUIPOTENTIAL_NOTE } from "./equipotential";
import { KA_PH_EP_SYSTEM_NOTE } from "./system";
import { KA_PH_EP_CONDUCTORS_NOTE } from "./conductors";
import { KA_PH_EP_CAPACITORS_NOTE } from "./capacitors";
import { KA_PH_EP_STORED_NOTE } from "./stored";

export { KA_PH_EP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/electrostatic-potential-and-capacitance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-ep-` here and `kapep-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_EP_NOTES: Record<string, SubtopicNote> = {
  "kap-ep-potential": KA_PH_EP_POTENTIAL_NOTE,
  "kap-ep-equipotential": KA_PH_EP_EQUIPOTENTIAL_NOTE,
  "kap-ep-system": KA_PH_EP_SYSTEM_NOTE,
  "kap-ep-conductors": KA_PH_EP_CONDUCTORS_NOTE,
  "kap-ep-capacitors": KA_PH_EP_CAPACITORS_NOTE,
  "kap-ep-stored": KA_PH_EP_STORED_NOTE,
};

export const KA_PH_EP_SLUGS = Object.keys(KA_PH_EP_NOTES);
