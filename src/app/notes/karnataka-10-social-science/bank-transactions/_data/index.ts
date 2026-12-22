import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_BT_FUNCTIONS_NOTE } from "./functions";
import { KT_SS_BT_ACCOUNTS_NOTE } from "./accounts";

export { KT_SS_BT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/bank-transactions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-bt-` here and `ktxbt-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_BT_NOTES: Record<string, SubtopicNote> = {
  "ktx-bt-functions": KT_SS_BT_FUNCTIONS_NOTE,
  "ktx-bt-accounts": KT_SS_BT_ACCOUNTS_NOTE,
};

export const KT_SS_BT_SLUGS = Object.keys(KT_SS_BT_NOTES);
