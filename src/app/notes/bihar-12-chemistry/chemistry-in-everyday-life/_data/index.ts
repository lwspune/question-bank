import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_CE_DRUGS_NOTE } from "./drugs";
import { BH_CH_CE_THERAPEUTIC_NOTE } from "./therapeutic";
import { BH_CH_CE_FOOD_NOTE } from "./food";
import { BH_CH_CE_CLEANSING_NOTE } from "./cleansing";

export { BH_CH_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/chemistry-in-everyday-life/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-ce-` here and `bhcce-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_CE_NOTES: Record<string, SubtopicNote> = {
  "bhc-ce-drugs": BH_CH_CE_DRUGS_NOTE,
  "bhc-ce-therapeutic": BH_CH_CE_THERAPEUTIC_NOTE,
  "bhc-ce-food": BH_CH_CE_FOOD_NOTE,
  "bhc-ce-cleansing": BH_CH_CE_CLEANSING_NOTE,
};

export const BH_CH_CE_SLUGS = Object.keys(BH_CH_CE_NOTES);
