import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_RE_AWAKENING_NOTE } from "./awakening";
import { BT_SS_RE_UPRISINGS_NOTE } from "./uprisings";
import { BT_SS_RE_UNITY_NOTE } from "./unity";
import { BT_SS_RE_IMPERIALISM_NOTE } from "./imperialism";

export { BT_SS_RE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/the-rise-of-nationalism-in-europe/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-re-` here and `btxre-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_RE_NOTES: Record<string, SubtopicNote> = {
  "btx-re-awakening": BT_SS_RE_AWAKENING_NOTE,
  "btx-re-uprisings": BT_SS_RE_UPRISINGS_NOTE,
  "btx-re-unity": BT_SS_RE_UNITY_NOTE,
  "btx-re-imperialism": BT_SS_RE_IMPERIALISM_NOTE,
};

export const BT_SS_RE_SLUGS = Object.keys(BT_SS_RE_NOTES);
