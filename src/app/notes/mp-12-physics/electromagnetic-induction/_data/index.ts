import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_EI_FLUX_NOTE } from "./flux";
import { MP_PH_EI_LENZ_NOTE } from "./lenz";
import { MP_PH_EI_MOTIONAL_NOTE } from "./motional";
import { MP_PH_EI_INDUCTANCE_NOTE } from "./inductance";
import { MP_PH_EI_GENERATOR_NOTE } from "./generator";

export { MP_PH_EI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/electromagnetic-induction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-ei-` here and `mppei-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_EI_NOTES: Record<string, SubtopicNote> = {
  "mpp-ei-flux": MP_PH_EI_FLUX_NOTE,
  "mpp-ei-lenz": MP_PH_EI_LENZ_NOTE,
  "mpp-ei-motional": MP_PH_EI_MOTIONAL_NOTE,
  "mpp-ei-inductance": MP_PH_EI_INDUCTANCE_NOTE,
  "mpp-ei-generator": MP_PH_EI_GENERATOR_NOTE,
};

export const MP_PH_EI_SLUGS = Object.keys(MP_PH_EI_NOTES);
