import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_AG_FARMING_NOTE } from "./farming";
import { MT_SS_AG_SEASONS_NOTE } from "./seasons";
import { MT_SS_AG_CROPS_NOTE } from "./crops";
import { MT_SS_AG_REFORMS_NOTE } from "./reforms";

export { MT_SS_AG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/agriculture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-ag-` here and `mtxag-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_AG_NOTES: Record<string, SubtopicNote> = {
  "mtx-ag-farming": MT_SS_AG_FARMING_NOTE,
  "mtx-ag-seasons": MT_SS_AG_SEASONS_NOTE,
  "mtx-ag-crops": MT_SS_AG_CROPS_NOTE,
  "mtx-ag-reforms": MT_SS_AG_REFORMS_NOTE,
};

export const MT_SS_AG_SLUGS = Object.keys(MT_SS_AG_NOTES);
