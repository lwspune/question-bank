import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_DM_INTRO_NOTE } from "./intro";
import { BT_SS_DM_FLOOD_NOTE } from "./flood";
import { BT_SS_DM_EARTHQUAKE_NOTE } from "./earthquake";
import { BT_SS_DM_LIFESAVING_NOTE } from "./lifesaving";
import { BT_SS_DM_COMMUNICATION_NOTE } from "./communication";
import { BT_SS_DM_COEXISTENCE_NOTE } from "./coexistence";

export { BT_SS_DM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/disaster-management/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-dm-` here and `btxdm-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_DM_NOTES: Record<string, SubtopicNote> = {
  "btx-dm-intro": BT_SS_DM_INTRO_NOTE,
  "btx-dm-flood": BT_SS_DM_FLOOD_NOTE,
  "btx-dm-earthquake": BT_SS_DM_EARTHQUAKE_NOTE,
  "btx-dm-lifesaving": BT_SS_DM_LIFESAVING_NOTE,
  "btx-dm-communication": BT_SS_DM_COMMUNICATION_NOTE,
  "btx-dm-coexistence": BT_SS_DM_COEXISTENCE_NOTE,
};

export const BT_SS_DM_SLUGS = Object.keys(BT_SS_DM_NOTES);
