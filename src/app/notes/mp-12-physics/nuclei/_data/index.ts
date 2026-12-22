import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_NU_COMPOSITION_NOTE } from "./composition";
import { MP_PH_NU_BINDING_NOTE } from "./binding";
import { MP_PH_NU_FORCE_NOTE } from "./force";
import { MP_PH_NU_RADIOACTIVITY_NOTE } from "./radioactivity";
import { MP_PH_NU_ENERGY_NOTE } from "./energy";

export { MP_PH_NU_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/nuclei/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-nu-` here and `mppnu-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_NU_NOTES: Record<string, SubtopicNote> = {
  "mpp-nu-composition": MP_PH_NU_COMPOSITION_NOTE,
  "mpp-nu-binding": MP_PH_NU_BINDING_NOTE,
  "mpp-nu-force": MP_PH_NU_FORCE_NOTE,
  "mpp-nu-radioactivity": MP_PH_NU_RADIOACTIVITY_NOTE,
  "mpp-nu-energy": MP_PH_NU_ENERGY_NOTE,
};

export const MP_PH_NU_SLUGS = Object.keys(MP_PH_NU_NOTES);
