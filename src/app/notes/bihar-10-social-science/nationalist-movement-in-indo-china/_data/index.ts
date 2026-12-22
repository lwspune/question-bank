import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_NM_FRENCH_NOTE } from "./french";
import { BT_SS_NM_VIETNAM_NOTE } from "./vietnam";
import { BT_SS_NM_LAOS_NOTE } from "./laos";

export { BT_SS_NM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/nationalist-movement-in-indo-china/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-nm-` here and `btxnm-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_NM_NOTES: Record<string, SubtopicNote> = {
  "btx-nm-french": BT_SS_NM_FRENCH_NOTE,
  "btx-nm-vietnam": BT_SS_NM_VIETNAM_NOTE,
  "btx-nm-laos": BT_SS_NM_LAOS_NOTE,
};

export const BT_SS_NM_SLUGS = Object.keys(BT_SS_NM_NOTES);
