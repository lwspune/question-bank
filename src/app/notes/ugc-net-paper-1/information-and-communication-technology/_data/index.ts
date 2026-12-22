import type { SubtopicNote } from "@/app/notes/_types";
import { UGN_IC_TERMS_NOTE } from "./terms";
import { UGN_IC_INTERNET_NOTE } from "./internet";
import { UGN_IC_DIGITAL_NOTE } from "./digital";
import { UGN_IC_GOVERNANCE_NOTE } from "./governance";

export { UGN_IC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ugc-net-paper-1/information-and-communication-technology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ugn-ic-` here and `ugnic-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UGN_IC_NOTES: Record<string, SubtopicNote> = {
  "ugn-ic-terms": UGN_IC_TERMS_NOTE,
  "ugn-ic-internet": UGN_IC_INTERNET_NOTE,
  "ugn-ic-digital": UGN_IC_DIGITAL_NOTE,
  "ugn-ic-governance": UGN_IC_GOVERNANCE_NOTE,
};

export const UGN_IC_SLUGS = Object.keys(UGN_IC_NOTES);
