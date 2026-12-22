import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_GW_PREMODERN_NOTE } from "./premodern";
import { MT_SS_GW_NINETEENTH_NOTE } from "./nineteenth";
import { MT_SS_GW_INTERWAR_NOTE } from "./interwar";
import { MT_SS_GW_POSTWAR_NOTE } from "./postwar";

export { MT_SS_GW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/the-making-of-a-global-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-gw-` here and `mtxgw-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_GW_NOTES: Record<string, SubtopicNote> = {
  "mtx-gw-premodern": MT_SS_GW_PREMODERN_NOTE,
  "mtx-gw-nineteenth": MT_SS_GW_NINETEENTH_NOTE,
  "mtx-gw-interwar": MT_SS_GW_INTERWAR_NOTE,
  "mtx-gw-postwar": MT_SS_GW_POSTWAR_NOTE,
};

export const MT_SS_GW_SLUGS = Object.keys(MT_SS_GW_NOTES);
