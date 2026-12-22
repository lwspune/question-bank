import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_RO_LIFESPAN_NOTE } from "./lifespan";
import { BH_BI_RO_ASEXUAL_NOTE } from "./asexual";
import { BH_BI_RO_SEXUAL_NOTE } from "./sexual";

export { BH_BI_RO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/reproduction-in-organisms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-ro-` here and `bhbro-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_RO_NOTES: Record<string, SubtopicNote> = {
  "bhb-ro-lifespan": BH_BI_RO_LIFESPAN_NOTE,
  "bhb-ro-asexual": BH_BI_RO_ASEXUAL_NOTE,
  "bhb-ro-sexual": BH_BI_RO_SEXUAL_NOTE,
};

export const BH_BI_RO_SLUGS = Object.keys(BH_BI_RO_NOTES);
