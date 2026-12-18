import type { SubtopicNote } from "@/app/notes/_types";
import { UP_PH_NU_COMPOSITION_NOTE } from "./composition";
import { UP_PH_NU_SIZE_NOTE } from "./size";
import { UP_PH_NU_BINDING_NOTE } from "./binding";
import { UP_PH_NU_FORCE_NOTE } from "./force";
import { UP_PH_NU_RADIOACTIVITY_NOTE } from "./radioactivity";
import { UP_PH_NU_ENERGY_NOTE } from "./energy";

export { UP_PH_NU_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-physics/nuclei/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upp-nu-` here and `uppnu-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_PH_NU_NOTES: Record<string, SubtopicNote> = {
  "upp-nu-composition": UP_PH_NU_COMPOSITION_NOTE,
  "upp-nu-size": UP_PH_NU_SIZE_NOTE,
  "upp-nu-binding": UP_PH_NU_BINDING_NOTE,
  "upp-nu-force": UP_PH_NU_FORCE_NOTE,
  "upp-nu-radioactivity": UP_PH_NU_RADIOACTIVITY_NOTE,
  "upp-nu-energy": UP_PH_NU_ENERGY_NOTE,
};

export const UP_PH_NU_SLUGS = Object.keys(UP_PH_NU_NOTES);
