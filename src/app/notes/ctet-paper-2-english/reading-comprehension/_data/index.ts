import type { SubtopicNote } from "@/app/notes/_types";
import { C2_EN_RC_PROSE_NOTE } from "./prose";
import { C2_EN_RC_POEM_NOTE } from "./poem";
import { C2_EN_RC_GRAMMAR_NOTE } from "./grammar";

export { C2_EN_RC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-english/reading-comprehension/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2e-rc-` here and `c2erc-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_EN_RC_NOTES: Record<string, SubtopicNote> = {
  "c2e-rc-prose": C2_EN_RC_PROSE_NOTE,
  "c2e-rc-poem": C2_EN_RC_POEM_NOTE,
  "c2e-rc-grammar": C2_EN_RC_GRAMMAR_NOTE,
};

export const C2_EN_RC_SLUGS = Object.keys(C2_EN_RC_NOTES);
