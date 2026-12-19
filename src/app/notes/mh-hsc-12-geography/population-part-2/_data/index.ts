import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_GE_P2_PYRAMIDS_NOTE } from "./pyramids";
import { HSC_GE_P2_SEX_NOTE } from "./sex";
import { HSC_GE_P2_DIVIDEND_NOTE } from "./dividend";
import { HSC_GE_P2_LITERACY_NOTE } from "./literacy";
import { HSC_GE_P2_OCCUPATION_NOTE } from "./occupation";
import { HSC_GE_P2_RURAL_URBAN_NOTE } from "./rural-urban";
import { HSC_GE_P2_MIGRATION_NOTE } from "./migration";
import { HSC_GE_P2_IMPACT_NOTE } from "./impact";

export { HSC_GE_P2_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-geography/population-part-2/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscg-p2-` here and `hscgp2-` on concept slugs.
 *
 * 8 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_GE_P2_NOTES: Record<string, SubtopicNote> = {
  "hscg-p2-pyramids": HSC_GE_P2_PYRAMIDS_NOTE,
  "hscg-p2-sex": HSC_GE_P2_SEX_NOTE,
  "hscg-p2-dividend": HSC_GE_P2_DIVIDEND_NOTE,
  "hscg-p2-literacy": HSC_GE_P2_LITERACY_NOTE,
  "hscg-p2-occupation": HSC_GE_P2_OCCUPATION_NOTE,
  "hscg-p2-rural-urban": HSC_GE_P2_RURAL_URBAN_NOTE,
  "hscg-p2-migration": HSC_GE_P2_MIGRATION_NOTE,
  "hscg-p2-impact": HSC_GE_P2_IMPACT_NOTE,
};

export const HSC_GE_P2_SLUGS = Object.keys(HSC_GE_P2_NOTES);
