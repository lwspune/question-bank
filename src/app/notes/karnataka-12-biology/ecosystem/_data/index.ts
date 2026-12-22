import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_EC_PRODUCTIVITY_NOTE } from "./productivity";
import { KA_BI_EC_DECOMPOSITION_NOTE } from "./decomposition";
import { KA_BI_EC_PYRAMIDS_NOTE } from "./pyramids";

export { KA_BI_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/ecosystem/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-ec-` here and `kabec-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_EC_NOTES: Record<string, SubtopicNote> = {
  "kab-ec-productivity": KA_BI_EC_PRODUCTIVITY_NOTE,
  "kab-ec-decomposition": KA_BI_EC_DECOMPOSITION_NOTE,
  "kab-ec-pyramids": KA_BI_EC_PYRAMIDS_NOTE,
};

export const KA_BI_EC_SLUGS = Object.keys(KA_BI_EC_NOTES);
