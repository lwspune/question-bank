import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_EI_FLUX_NOTE } from "./flux";
import { BH_PH_EI_LENZ_NOTE } from "./lenz";
import { BH_PH_EI_INDUCTANCE_NOTE } from "./inductance";
import { BH_PH_EI_GENERATOR_NOTE } from "./generator";

export { BH_PH_EI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/electromagnetic-induction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-ei-` here and `bhpei-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_EI_NOTES: Record<string, SubtopicNote> = {
  "bhp-ei-flux": BH_PH_EI_FLUX_NOTE,
  "bhp-ei-lenz": BH_PH_EI_LENZ_NOTE,
  "bhp-ei-inductance": BH_PH_EI_INDUCTANCE_NOTE,
  "bhp-ei-generator": BH_PH_EI_GENERATOR_NOTE,
};

export const BH_PH_EI_SLUGS = Object.keys(BH_PH_EI_NOTES);
