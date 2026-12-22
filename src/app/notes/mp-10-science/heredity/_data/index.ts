import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_HE_MENDEL_NOTE } from "./mendel";
import { MT_SC_HE_GENES_NOTE } from "./genes";
import { MT_SC_HE_SEX_NOTE } from "./sex";

export { MT_SC_HE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/heredity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-he-` here and `mtshe-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_HE_NOTES: Record<string, SubtopicNote> = {
  "mts-he-mendel": MT_SC_HE_MENDEL_NOTE,
  "mts-he-genes": MT_SC_HE_GENES_NOTE,
  "mts-he-sex": MT_SC_HE_SEX_NOTE,
};

export const MT_SC_HE_SLUGS = Object.keys(MT_SC_HE_NOTES);
