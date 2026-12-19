import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_NU_COMPOSITION_NOTE } from "./composition";
import { BH_PH_NU_SIZE_NOTE } from "./size";
import { BH_PH_NU_BINDING_NOTE } from "./binding";
import { BH_PH_NU_RADIOACTIVITY_NOTE } from "./radioactivity";
import { BH_PH_NU_ENERGY_NOTE } from "./energy";

export { BH_PH_NU_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/nuclei/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-nu-` here and `bhpnu-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_NU_NOTES: Record<string, SubtopicNote> = {
  "bhp-nu-composition": BH_PH_NU_COMPOSITION_NOTE,
  "bhp-nu-size": BH_PH_NU_SIZE_NOTE,
  "bhp-nu-binding": BH_PH_NU_BINDING_NOTE,
  "bhp-nu-radioactivity": BH_PH_NU_RADIOACTIVITY_NOTE,
  "bhp-nu-energy": BH_PH_NU_ENERGY_NOTE,
};

export const BH_PH_NU_SLUGS = Object.keys(BH_PH_NU_NOTES);
