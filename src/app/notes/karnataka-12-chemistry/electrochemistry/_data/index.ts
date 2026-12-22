import type { SubtopicNote } from "@/app/notes/_types";
import { KA_CH_EC_GALVANIC_NOTE } from "./galvanic";
import { KA_CH_EC_NERNST_NOTE } from "./nernst";
import { KA_CH_EC_CONDUCTANCE_NOTE } from "./conductance";
import { KA_CH_EC_ELECTROLYSIS_NOTE } from "./electrolysis";
import { KA_CH_EC_BATTERIES_NOTE } from "./batteries";
import { KA_CH_EC_FUELCELLS_NOTE } from "./fuelcells";
import { KA_CH_EC_CORROSION_NOTE } from "./corrosion";

export { KA_CH_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-chemistry/electrochemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kac-ec-` here and `kacec-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_CH_EC_NOTES: Record<string, SubtopicNote> = {
  "kac-ec-galvanic": KA_CH_EC_GALVANIC_NOTE,
  "kac-ec-nernst": KA_CH_EC_NERNST_NOTE,
  "kac-ec-conductance": KA_CH_EC_CONDUCTANCE_NOTE,
  "kac-ec-electrolysis": KA_CH_EC_ELECTROLYSIS_NOTE,
  "kac-ec-batteries": KA_CH_EC_BATTERIES_NOTE,
  "kac-ec-fuelcells": KA_CH_EC_FUELCELLS_NOTE,
  "kac-ec-corrosion": KA_CH_EC_CORROSION_NOTE,
};

export const KA_CH_EC_SLUGS = Object.keys(KA_CH_EC_NOTES);
