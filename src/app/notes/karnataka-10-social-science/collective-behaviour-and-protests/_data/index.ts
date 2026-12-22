import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_CB_COLLECTIVE_NOTE } from "./collective";
import { KT_SS_CB_MOVEMENTS_NOTE } from "./movements";
import { KT_SS_CB_SHG_NOTE } from "./shg";

export { KT_SS_CB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/collective-behaviour-and-protests/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-cb-` here and `ktxcb-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_CB_NOTES: Record<string, SubtopicNote> = {
  "ktx-cb-collective": KT_SS_CB_COLLECTIVE_NOTE,
  "ktx-cb-movements": KT_SS_CB_MOVEMENTS_NOTE,
  "ktx-cb-shg": KT_SS_CB_SHG_NOTE,
};

export const KT_SS_CB_SLUGS = Object.keys(KT_SS_CB_NOTES);
