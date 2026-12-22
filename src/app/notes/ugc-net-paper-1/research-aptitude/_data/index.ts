import type { SubtopicNote } from "@/app/notes/_types";
import { UGN_RA_MEANING_NOTE } from "./meaning";
import { UGN_RA_METHODS_NOTE } from "./methods";
import { UGN_RA_STEPS_NOTE } from "./steps";
import { UGN_RA_WRITING_NOTE } from "./writing";
import { UGN_RA_ETHICS_NOTE } from "./ethics";
import { UGN_RA_ICT_NOTE } from "./ict";

export { UGN_RA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ugc-net-paper-1/research-aptitude/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ugn-ra-` here and `ugnra-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UGN_RA_NOTES: Record<string, SubtopicNote> = {
  "ugn-ra-meaning": UGN_RA_MEANING_NOTE,
  "ugn-ra-methods": UGN_RA_METHODS_NOTE,
  "ugn-ra-steps": UGN_RA_STEPS_NOTE,
  "ugn-ra-writing": UGN_RA_WRITING_NOTE,
  "ugn-ra-ethics": UGN_RA_ETHICS_NOTE,
  "ugn-ra-ict": UGN_RA_ICT_NOTE,
};

export const UGN_RA_SLUGS = Object.keys(UGN_RA_NOTES);
