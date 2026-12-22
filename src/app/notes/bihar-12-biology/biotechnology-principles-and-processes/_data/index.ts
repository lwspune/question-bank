import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_BP_PRINCIPLES_NOTE } from "./principles";
import { BH_BI_BP_RESTRICTION_NOTE } from "./restriction";
import { BH_BI_BP_VECTORS_NOTE } from "./vectors";
import { BH_BI_BP_ISOLATION_NOTE } from "./isolation";
import { BH_BI_BP_INSERTION_NOTE } from "./insertion";

export { BH_BI_BP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/biotechnology-principles-and-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-bp-` here and `bhbbp-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_BP_NOTES: Record<string, SubtopicNote> = {
  "bhb-bp-principles": BH_BI_BP_PRINCIPLES_NOTE,
  "bhb-bp-restriction": BH_BI_BP_RESTRICTION_NOTE,
  "bhb-bp-vectors": BH_BI_BP_VECTORS_NOTE,
  "bhb-bp-isolation": BH_BI_BP_ISOLATION_NOTE,
  "bhb-bp-insertion": BH_BI_BP_INSERTION_NOTE,
};

export const BH_BI_BP_SLUGS = Object.keys(BH_BI_BP_NOTES);
