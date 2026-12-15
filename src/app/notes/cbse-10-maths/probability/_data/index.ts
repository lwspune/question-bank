import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_PR_THEORY_NOTE } from "./theory";
import { CT_MA_PR_COMPLEMENT_NOTE } from "./complement";
import { CT_MA_PR_CARDS_NOTE } from "./cards";
import { CT_MA_PR_OBJECTS_NOTE } from "./objects";
import { CT_MA_PR_GEOMETRIC_NOTE } from "./geometric";

export { CT_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-pr-` here and `ctmpr-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "ctm-pr-theory": CT_MA_PR_THEORY_NOTE,
  "ctm-pr-complement": CT_MA_PR_COMPLEMENT_NOTE,
  "ctm-pr-cards": CT_MA_PR_CARDS_NOTE,
  "ctm-pr-objects": CT_MA_PR_OBJECTS_NOTE,
  "ctm-pr-geometric": CT_MA_PR_GEOMETRIC_NOTE,
};

export const CT_MA_PR_SLUGS = Object.keys(CT_MA_PR_NOTES);
