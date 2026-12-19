import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_SS_AMORPHOUS_NOTE } from "./amorphous";
import { BH_CH_SS_CLASSIFICATION_NOTE } from "./classification";
import { BH_CH_SS_LATTICES_NOTE } from "./lattices";
import { BH_CH_SS_ATOMS_NOTE } from "./atoms";
import { BH_CH_SS_PACKED_NOTE } from "./packed";
import { BH_CH_SS_PACKING_NOTE } from "./packing";
import { BH_CH_SS_IMPERFECTIONS_NOTE } from "./imperfections";
import { BH_CH_SS_MAGNETIC_NOTE } from "./magnetic";

export { BH_CH_SS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/the-solid-state/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-ss-` here and `bhcss-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_SS_NOTES: Record<string, SubtopicNote> = {
  "bhc-ss-amorphous": BH_CH_SS_AMORPHOUS_NOTE,
  "bhc-ss-classification": BH_CH_SS_CLASSIFICATION_NOTE,
  "bhc-ss-lattices": BH_CH_SS_LATTICES_NOTE,
  "bhc-ss-atoms": BH_CH_SS_ATOMS_NOTE,
  "bhc-ss-packed": BH_CH_SS_PACKED_NOTE,
  "bhc-ss-packing": BH_CH_SS_PACKING_NOTE,
  "bhc-ss-imperfections": BH_CH_SS_IMPERFECTIONS_NOTE,
  "bhc-ss-magnetic": BH_CH_SS_MAGNETIC_NOTE,
};

export const BH_CH_SS_SLUGS = Object.keys(BH_CH_SS_NOTES);
