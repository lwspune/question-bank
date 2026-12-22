import type { SubtopicNote } from "@/app/notes/_types";
import { KA_PH_DN_PHOTOEMISSION_NOTE } from "./photoemission";
import { KA_PH_DN_EQUATION_NOTE } from "./equation";
import { KA_PH_DN_DEBROGLIE_NOTE } from "./debroglie";

export { KA_PH_DN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-physics/dual-nature-of-radiation-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kap-dn-` here and `kapdn-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_PH_DN_NOTES: Record<string, SubtopicNote> = {
  "kap-dn-photoemission": KA_PH_DN_PHOTOEMISSION_NOTE,
  "kap-dn-equation": KA_PH_DN_EQUATION_NOTE,
  "kap-dn-debroglie": KA_PH_DN_DEBROGLIE_NOTE,
};

export const KA_PH_DN_SLUGS = Object.keys(KA_PH_DN_NOTES);
