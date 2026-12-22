import type { SubtopicNote } from "@/app/notes/_types";
import { UGN_HE_ANCIENT_NOTE } from "./ancient";
import { UGN_HE_MEDIEVAL_NOTE } from "./medieval";
import { UGN_HE_COLONIAL_NOTE } from "./colonial";
import { UGN_HE_INDEPENDENCE_NOTE } from "./independence";
import { UGN_HE_POLICIES_NOTE } from "./policies";
import { UGN_HE_PROFESSIONAL_NOTE } from "./professional";
import { UGN_HE_LEARNING_NOTE } from "./learning";
import { UGN_HE_VALUES_NOTE } from "./values";

export { UGN_HE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ugc-net-paper-1/higher-education-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ugn-he-` here and `ugnhe-` on concept slugs.
 *
 * 8 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UGN_HE_NOTES: Record<string, SubtopicNote> = {
  "ugn-he-ancient": UGN_HE_ANCIENT_NOTE,
  "ugn-he-medieval": UGN_HE_MEDIEVAL_NOTE,
  "ugn-he-colonial": UGN_HE_COLONIAL_NOTE,
  "ugn-he-independence": UGN_HE_INDEPENDENCE_NOTE,
  "ugn-he-policies": UGN_HE_POLICIES_NOTE,
  "ugn-he-professional": UGN_HE_PROFESSIONAL_NOTE,
  "ugn-he-learning": UGN_HE_LEARNING_NOTE,
  "ugn-he-values": UGN_HE_VALUES_NOTE,
};

export const UGN_HE_SLUGS = Object.keys(UGN_HE_NOTES);
