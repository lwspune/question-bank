import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_NI_EARLY_NOTE } from "./early";
import { BT_SS_NI_WAR_NOTE } from "./war";
import { BT_SS_NI_STRANDS_NOTE } from "./strands";
import { BT_SS_NI_CIVIL_NOTE } from "./civil";
import { BT_SS_NI_BELONGING_NOTE } from "./belonging";

export { BT_SS_NI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/nationalism-in-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-ni-` here and `btxni-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_NI_NOTES: Record<string, SubtopicNote> = {
  "btx-ni-early": BT_SS_NI_EARLY_NOTE,
  "btx-ni-war": BT_SS_NI_WAR_NOTE,
  "btx-ni-strands": BT_SS_NI_STRANDS_NOTE,
  "btx-ni-civil": BT_SS_NI_CIVIL_NOTE,
  "btx-ni-belonging": BT_SS_NI_BELONGING_NOTE,
};

export const BT_SS_NI_SLUGS = Object.keys(BT_SS_NI_NOTES);
