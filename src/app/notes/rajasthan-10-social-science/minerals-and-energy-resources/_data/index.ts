import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_ME_OCCURRENCE_NOTE } from "./occurrence";
import { RT_SS_ME_FERROUS_NOTE } from "./ferrous";
import { RT_SS_ME_NONMETALLIC_NOTE } from "./nonmetallic";
import { RT_SS_ME_CONVENTIONAL_NOTE } from "./conventional";
import { RT_SS_ME_NONCONVENTIONAL_NOTE } from "./nonconventional";

export { RT_SS_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/minerals-and-energy-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-me-` here and `rtxme-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_ME_NOTES: Record<string, SubtopicNote> = {
  "rtx-me-occurrence": RT_SS_ME_OCCURRENCE_NOTE,
  "rtx-me-ferrous": RT_SS_ME_FERROUS_NOTE,
  "rtx-me-nonmetallic": RT_SS_ME_NONMETALLIC_NOTE,
  "rtx-me-conventional": RT_SS_ME_CONVENTIONAL_NOTE,
  "rtx-me-nonconventional": RT_SS_ME_NONCONVENTIONAL_NOTE,
};

export const RT_SS_ME_SLUGS = Object.keys(RT_SS_ME_NOTES);
