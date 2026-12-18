import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_EI_FARADAY_NOTE } from "./faraday";
import { UP_PH_EI_LENZ_NOTE } from "./lenz";
import { UP_PH_EI_MOTIONAL_NOTE } from "./motional";
import { UP_PH_EI_INDUCTANCE_NOTE } from "./inductance";
import { UP_PH_EI_GENERATOR_NOTE } from "./generator";

export { UP_PH_EI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/electromagnetic-induction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-ei-` here and `uppei-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_EI_NOTES: Record<string, SubtopicNote> = {
  "upp-ei-faraday": UP_PH_EI_FARADAY_NOTE,
  "upp-ei-lenz": UP_PH_EI_LENZ_NOTE,
  "upp-ei-motional": UP_PH_EI_MOTIONAL_NOTE,
  "upp-ei-inductance": UP_PH_EI_INDUCTANCE_NOTE,
  "upp-ei-generator": UP_PH_EI_GENERATOR_NOTE,
};

export const UP_PH_EI_SLUGS = Object.keys(UP_PH_EI_NOTES);
