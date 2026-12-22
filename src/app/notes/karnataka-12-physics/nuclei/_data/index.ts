import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_NU_COMPOSITION_NOTE } from "./composition";
import { KA_PH_NU_BINDING_NOTE } from "./binding";
import { KA_PH_NU_FORCE_NOTE } from "./force";

export { KA_PH_NU_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/nuclei/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-nu-` here and `kapnu-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_NU_NOTES: Record<string, SubtopicNote> = {
  "kap-nu-composition": KA_PH_NU_COMPOSITION_NOTE,
  "kap-nu-binding": KA_PH_NU_BINDING_NOTE,
  "kap-nu-force": KA_PH_NU_FORCE_NOTE,
};

export const KA_PH_NU_SLUGS = Object.keys(KA_PH_NU_NOTES);
