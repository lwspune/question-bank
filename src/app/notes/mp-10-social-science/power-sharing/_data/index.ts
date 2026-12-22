import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_PS_STORIES_NOTE } from "./stories";
import { MT_SS_PS_MAJORITARIANISM_NOTE } from "./majoritarianism";
import { MT_SS_PS_ACCOMMODATION_NOTE } from "./accommodation";
import { MT_SS_PS_DESIRABLE_NOTE } from "./desirable";

export { MT_SS_PS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/power-sharing/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-ps-` here and `mtxps-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_PS_NOTES: Record<string, SubtopicNote> = {
  "mtx-ps-stories": MT_SS_PS_STORIES_NOTE,
  "mtx-ps-majoritarianism": MT_SS_PS_MAJORITARIANISM_NOTE,
  "mtx-ps-accommodation": MT_SS_PS_ACCOMMODATION_NOTE,
  "mtx-ps-desirable": MT_SS_PS_DESIRABLE_NOTE,
};

export const MT_SS_PS_SLUGS = Object.keys(MT_SS_PS_NOTES);
