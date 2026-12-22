import type { SubtopicNote } from "@/app/notes/_types";
import { UGN_CA_READING_NOTE } from "./reading";

export { UGN_CA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ugc-net-paper-1/comprehension/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ugn-ca-` here and `ugnca-` on concept slugs.
 *
 * 1 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UGN_CA_NOTES: Record<string, SubtopicNote> = {
  "ugn-ca-reading": UGN_CA_READING_NOTE,
};

export const UGN_CA_SLUGS = Object.keys(UGN_CA_NOTES);
