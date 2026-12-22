import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_UU_ANCIENT_NOTE } from "./ancient";
import { BT_SS_UU_COLONIAL_NOTE } from "./colonial";
import { BT_SS_UU_ADMINISTRATION_NOTE } from "./administration";

export { BT_SS_UU_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/urbanisation-and-urban-life/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-uu-` here and `btxuu-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_UU_NOTES: Record<string, SubtopicNote> = {
  "btx-uu-ancient": BT_SS_UU_ANCIENT_NOTE,
  "btx-uu-colonial": BT_SS_UU_COLONIAL_NOTE,
  "btx-uu-administration": BT_SS_UU_ADMINISTRATION_NOTE,
};

export const BT_SS_UU_SLUGS = Object.keys(BT_SS_UU_NOTES);
