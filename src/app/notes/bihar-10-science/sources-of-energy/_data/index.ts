import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_SE_CONVENTIONAL_NOTE } from "./conventional";
import { BT_SC_SE_NONCONVENTIONAL_NOTE } from "./nonconventional";
import { BT_SC_SE_ENVIRONMENT_NOTE } from "./environment";

export { BT_SC_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/sources-of-energy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-se-` here and `btsse-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_SE_NOTES: Record<string, SubtopicNote> = {
  "bts-se-conventional": BT_SC_SE_CONVENTIONAL_NOTE,
  "bts-se-nonconventional": BT_SC_SE_NONCONVENTIONAL_NOTE,
  "bts-se-environment": BT_SC_SE_ENVIRONMENT_NOTE,
};

export const BT_SC_SE_SLUGS = Object.keys(BT_SC_SE_NOTES);
