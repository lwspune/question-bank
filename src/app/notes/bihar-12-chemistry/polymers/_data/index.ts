import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_PO_CLASSIFICATION_NOTE } from "./classification";
import { BH_CH_PO_TYPES_NOTE } from "./types";
import { BH_CH_PO_COMMERCIAL_NOTE } from "./commercial";

export { BH_CH_PO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/polymers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-po-` here and `bhcpo-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_PO_NOTES: Record<string, SubtopicNote> = {
  "bhc-po-classification": BH_CH_PO_CLASSIFICATION_NOTE,
  "bhc-po-types": BH_CH_PO_TYPES_NOTE,
  "bhc-po-commercial": BH_CH_PO_COMMERCIAL_NOTE,
};

export const BH_CH_PO_SLUGS = Object.keys(BH_CH_PO_NOTES);
