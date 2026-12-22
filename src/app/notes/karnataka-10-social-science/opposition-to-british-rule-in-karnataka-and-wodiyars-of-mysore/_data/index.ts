import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_OB_REBELLIONS_NOTE } from "./rebellions";
import { KT_SS_OB_WODIYARS_NOTE } from "./wodiyars";

export { KT_SS_OB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/opposition-to-british-rule-in-karnataka-and-wodiyars-of-mysore/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-ob-` here and `ktxob-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_OB_NOTES: Record<string, SubtopicNote> = {
  "ktx-ob-rebellions": KT_SS_OB_REBELLIONS_NOTE,
  "ktx-ob-wodiyars": KT_SS_OB_WODIYARS_NOTE,
};

export const KT_SS_OB_SLUGS = Object.keys(KT_SS_OB_NOTES);
