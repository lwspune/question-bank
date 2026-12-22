import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_PH_NU_COMPOSITION_NOTE } from "./composition";
import { RJ_PH_NU_BINDING_NOTE } from "./binding";
import { RJ_PH_NU_RADIOACTIVITY_NOTE } from "./radioactivity";
import { RJ_PH_NU_ENERGY_NOTE } from "./energy";

export { RJ_PH_NU_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-physics/nuclei/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjp-nu-` here and `rjpnu-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_PH_NU_NOTES: Record<string, SubtopicNote> = {
  "rjp-nu-composition": RJ_PH_NU_COMPOSITION_NOTE,
  "rjp-nu-binding": RJ_PH_NU_BINDING_NOTE,
  "rjp-nu-radioactivity": RJ_PH_NU_RADIOACTIVITY_NOTE,
  "rjp-nu-energy": RJ_PH_NU_ENERGY_NOTE,
};

export const RJ_PH_NU_SLUGS = Object.keys(RJ_PH_NU_NOTES);
