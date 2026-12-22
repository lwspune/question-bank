import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_ME_OCCURRENCE_NOTE } from "./occurrence";
import { BT_SS_ME_FERROUS_NOTE } from "./ferrous";
import { BT_SS_ME_NONMETALLIC_NOTE } from "./nonmetallic";
import { BT_SS_ME_CONSERVATION_NOTE } from "./conservation";
import { BT_SS_ME_CONVENTIONAL_NOTE } from "./conventional";
import { BT_SS_ME_NONCONVENTIONAL_NOTE } from "./nonconventional";

export { BT_SS_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/minerals-and-energy-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-me-` here and `btxme-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_ME_NOTES: Record<string, SubtopicNote> = {
  "btx-me-occurrence": BT_SS_ME_OCCURRENCE_NOTE,
  "btx-me-ferrous": BT_SS_ME_FERROUS_NOTE,
  "btx-me-nonmetallic": BT_SS_ME_NONMETALLIC_NOTE,
  "btx-me-conservation": BT_SS_ME_CONSERVATION_NOTE,
  "btx-me-conventional": BT_SS_ME_CONVENTIONAL_NOTE,
  "btx-me-nonconventional": BT_SS_ME_NONCONVENTIONAL_NOTE,
};

export const BT_SS_ME_SLUGS = Object.keys(BT_SS_ME_NOTES);
