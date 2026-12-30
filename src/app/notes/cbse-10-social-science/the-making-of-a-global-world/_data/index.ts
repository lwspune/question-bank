import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_GW_PREMODERN_NOTE } from "./premodern";
import { CT_SS_GW_NINETEENTH_NOTE } from "./nineteenth";
import { CT_SS_GW_INTERWAR_NOTE } from "./interwar";
import { CT_SS_GW_POSTWAR_NOTE } from "./postwar";

export { CT_SS_GW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/the-making-of-a-global-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-gw-` here and `ctxgw-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_GW_NOTES: Record<string, SubtopicNote> = {
  "ctx-gw-premodern": CT_SS_GW_PREMODERN_NOTE,
  "ctx-gw-nineteenth": CT_SS_GW_NINETEENTH_NOTE,
  "ctx-gw-interwar": CT_SS_GW_INTERWAR_NOTE,
  "ctx-gw-postwar": CT_SS_GW_POSTWAR_NOTE,
};

export const CT_SS_GW_SLUGS = Object.keys(CT_SS_GW_NOTES);
