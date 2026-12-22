import type { SubtopicNote } from "@/app/notes/_types";
import { UGN_CO_MEANING_NOTE } from "./meaning";
import { UGN_CO_BARRIERS_NOTE } from "./barriers";
import { UGN_CO_EFFECTIVE_NOTE } from "./effective";
import { UGN_CO_MEDIA_NOTE } from "./media";

export { UGN_CO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ugc-net-paper-1/communication/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ugn-co-` here and `ugnco-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UGN_CO_NOTES: Record<string, SubtopicNote> = {
  "ugn-co-meaning": UGN_CO_MEANING_NOTE,
  "ugn-co-barriers": UGN_CO_BARRIERS_NOTE,
  "ugn-co-effective": UGN_CO_EFFECTIVE_NOTE,
  "ugn-co-media": UGN_CO_MEDIA_NOTE,
};

export const UGN_CO_SLUGS = Object.keys(UGN_CO_NOTES);
