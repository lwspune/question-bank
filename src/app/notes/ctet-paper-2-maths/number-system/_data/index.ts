import type { SubtopicNote } from "@/app/notes/_types";
import { C2_MA_NS_KNOWING_NOTE } from "./knowing";
import { C2_MA_NS_WHOLE_NOTE } from "./whole";
import { C2_MA_NS_PLAYING_NOTE } from "./playing";
import { C2_MA_NS_INTEGERS_NOTE } from "./integers";
import { C2_MA_NS_FRACTIONS_NOTE } from "./fractions";

export { C2_MA_NS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-maths/number-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2m-ns-` here and `c2mns-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_MA_NS_NOTES: Record<string, SubtopicNote> = {
  "c2m-ns-knowing": C2_MA_NS_KNOWING_NOTE,
  "c2m-ns-whole": C2_MA_NS_WHOLE_NOTE,
  "c2m-ns-playing": C2_MA_NS_PLAYING_NOTE,
  "c2m-ns-integers": C2_MA_NS_INTEGERS_NOTE,
  "c2m-ns-fractions": C2_MA_NS_FRACTIONS_NOTE,
};

export const C2_MA_NS_SLUGS = Object.keys(C2_MA_NS_NOTES);
