import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_IN_INVERSE_NOTE } from "./inverse";
import { KA_MA_IN_SUBSTITUTION_NOTE } from "./substitution";
import { KA_MA_IN_PARTICULAR_NOTE } from "./particular";
import { KA_MA_IN_PARTIAL_NOTE } from "./partial";
import { KA_MA_IN_PARTS_NOTE } from "./parts";
import { KA_MA_IN_SPECIAL_NOTE } from "./special";
import { KA_MA_IN_FUNDAMENTAL_NOTE } from "./fundamental";
import { KA_MA_IN_PROPERTIES_NOTE } from "./properties";

export { KA_MA_IN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-in-` here and `kamin-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_IN_NOTES: Record<string, SubtopicNote> = {
  "kam-in-inverse": KA_MA_IN_INVERSE_NOTE,
  "kam-in-substitution": KA_MA_IN_SUBSTITUTION_NOTE,
  "kam-in-particular": KA_MA_IN_PARTICULAR_NOTE,
  "kam-in-partial": KA_MA_IN_PARTIAL_NOTE,
  "kam-in-parts": KA_MA_IN_PARTS_NOTE,
  "kam-in-special": KA_MA_IN_SPECIAL_NOTE,
  "kam-in-fundamental": KA_MA_IN_FUNDAMENTAL_NOTE,
  "kam-in-properties": KA_MA_IN_PROPERTIES_NOTE,
};

export const KA_MA_IN_SLUGS = Object.keys(KA_MA_IN_NOTES);
