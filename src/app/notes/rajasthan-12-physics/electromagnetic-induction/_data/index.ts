import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_EI_FLUX_NOTE } from "./flux";
import { RJ_PH_EI_LENZ_NOTE } from "./lenz";
import { RJ_PH_EI_MOTIONAL_NOTE } from "./motional";
import { RJ_PH_EI_INDUCTANCE_NOTE } from "./inductance";
import { RJ_PH_EI_GENERATOR_NOTE } from "./generator";

export { RJ_PH_EI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/electromagnetic-induction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-ei-` here and `rjpei-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_EI_NOTES: Record<string, SubtopicNote> = {
  "rjp-ei-flux": RJ_PH_EI_FLUX_NOTE,
  "rjp-ei-lenz": RJ_PH_EI_LENZ_NOTE,
  "rjp-ei-motional": RJ_PH_EI_MOTIONAL_NOTE,
  "rjp-ei-inductance": RJ_PH_EI_INDUCTANCE_NOTE,
  "rjp-ei-generator": RJ_PH_EI_GENERATOR_NOTE,
};

export const RJ_PH_EI_SLUGS = Object.keys(RJ_PH_EI_NOTES);
