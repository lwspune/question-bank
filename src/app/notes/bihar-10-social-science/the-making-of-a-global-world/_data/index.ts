import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_GW_NINETEENTH_NOTE } from "./nineteenth";
import { BT_SS_GW_INTERWAR_NOTE } from "./interwar";
import { BT_SS_GW_POSTWAR_NOTE } from "./postwar";

export { BT_SS_GW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/the-making-of-a-global-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-gw-` here and `btxgw-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_GW_NOTES: Record<string, SubtopicNote> = {
  "btx-gw-nineteenth": BT_SS_GW_NINETEENTH_NOTE,
  "btx-gw-interwar": BT_SS_GW_INTERWAR_NOTE,
  "btx-gw-postwar": BT_SS_GW_POSTWAR_NOTE,
};

export const BT_SS_GW_SLUGS = Object.keys(BT_SS_GW_NOTES);
