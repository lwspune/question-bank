import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_SC_REVOLUTION_NOTE } from "./revolution";
import { BT_SS_SC_SOCIALISM_NOTE } from "./socialism";

export { BT_SS_SC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/socialism-and-communism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-sc-` here and `btxsc-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_SC_NOTES: Record<string, SubtopicNote> = {
  "btx-sc-revolution": BT_SS_SC_REVOLUTION_NOTE,
  "btx-sc-socialism": BT_SS_SC_SOCIALISM_NOTE,
};

export const BT_SS_SC_SLUGS = Object.keys(BT_SS_SC_NOTES);
