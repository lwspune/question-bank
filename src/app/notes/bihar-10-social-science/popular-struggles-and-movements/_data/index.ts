import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_PS_STRUGGLES_NOTE } from "./struggles";
import { BT_SS_PS_GROUPS_NOTE } from "./groups";

export { BT_SS_PS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/popular-struggles-and-movements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-ps-` here and `btxps-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_PS_NOTES: Record<string, SubtopicNote> = {
  "btx-ps-struggles": BT_SS_PS_STRUGGLES_NOTE,
  "btx-ps-groups": BT_SS_PS_GROUPS_NOTE,
};

export const BT_SS_PS_SLUGS = Object.keys(BT_SS_PS_NOTES);
