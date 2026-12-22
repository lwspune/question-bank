import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_BP_PRINCIPLES_NOTE } from "./principles";
import { KA_BI_BP_RESTRICTION_NOTE } from "./restriction";
import { KA_BI_BP_VECTORS_NOTE } from "./vectors";
import { KA_BI_BP_ISOLATION_NOTE } from "./isolation";
import { KA_BI_BP_INSERTION_NOTE } from "./insertion";

export { KA_BI_BP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/biotechnology-principles-and-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-bp-` here and `kabbp-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_BP_NOTES: Record<string, SubtopicNote> = {
  "kab-bp-principles": KA_BI_BP_PRINCIPLES_NOTE,
  "kab-bp-restriction": KA_BI_BP_RESTRICTION_NOTE,
  "kab-bp-vectors": KA_BI_BP_VECTORS_NOTE,
  "kab-bp-isolation": KA_BI_BP_ISOLATION_NOTE,
  "kab-bp-insertion": KA_BI_BP_INSERTION_NOTE,
};

export const KA_BI_BP_SLUGS = Object.keys(KA_BI_BP_NOTES);
