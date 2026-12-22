import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_EI_FLUX_NOTE } from "./flux";
import { KA_PH_EI_LENZ_NOTE } from "./lenz";
import { KA_PH_EI_MOTIONAL_NOTE } from "./motional";
import { KA_PH_EI_INDUCTANCE_NOTE } from "./inductance";
import { KA_PH_EI_GENERATOR_NOTE } from "./generator";

export { KA_PH_EI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/electromagnetic-induction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-ei-` here and `kapei-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_EI_NOTES: Record<string, SubtopicNote> = {
  "kap-ei-flux": KA_PH_EI_FLUX_NOTE,
  "kap-ei-lenz": KA_PH_EI_LENZ_NOTE,
  "kap-ei-motional": KA_PH_EI_MOTIONAL_NOTE,
  "kap-ei-inductance": KA_PH_EI_INDUCTANCE_NOTE,
  "kap-ei-generator": KA_PH_EI_GENERATOR_NOTE,
};

export const KA_PH_EI_SLUGS = Object.keys(KA_PH_EI_NOTES);
