import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_FW_BIODIVERSITY_NOTE } from "./biodiversity";
import { BT_SS_FW_CONSERVATION_NOTE } from "./conservation";
import { BT_SS_FW_TYPES_NOTE } from "./types";

export { BT_SS_FW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/forest-and-wildlife-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-fw-` here and `btxfw-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_FW_NOTES: Record<string, SubtopicNote> = {
  "btx-fw-biodiversity": BT_SS_FW_BIODIVERSITY_NOTE,
  "btx-fw-conservation": BT_SS_FW_CONSERVATION_NOTE,
  "btx-fw-types": BT_SS_FW_TYPES_NOTE,
};

export const BT_SS_FW_SLUGS = Object.keys(BT_SS_FW_NOTES);
