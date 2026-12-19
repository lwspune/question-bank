import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_CK_RATE_NOTE } from "./rate";
import { BH_CH_CK_FACTORS_NOTE } from "./factors";
import { BH_CH_CK_INTEGRATED_NOTE } from "./integrated";
import { BH_CH_CK_TEMPERATURE_NOTE } from "./temperature";

export { BH_CH_CK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/chemical-kinetics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-ck-` here and `bhcck-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_CK_NOTES: Record<string, SubtopicNote> = {
  "bhc-ck-rate": BH_CH_CK_RATE_NOTE,
  "bhc-ck-factors": BH_CH_CK_FACTORS_NOTE,
  "bhc-ck-integrated": BH_CH_CK_INTEGRATED_NOTE,
  "bhc-ck-temperature": BH_CH_CK_TEMPERATURE_NOTE,
};

export const BH_CH_CK_SLUGS = Object.keys(BH_CH_CK_NOTES);
