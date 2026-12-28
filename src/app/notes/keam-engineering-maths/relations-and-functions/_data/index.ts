import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_RF_RELATIONS_NOTE } from "./relations";
import { KEM_RF_TYPES_NOTE } from "./types";
import { KEM_RF_VALUES_NOTE } from "./values";
import { KEM_RF_DOMAIN_NOTE } from "./domain";
import { KEM_RF_RANGE_NOTE } from "./range";
import { KEM_RF_COMPOSITION_NOTE } from "./composition";

export { KEM_RF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/relations-and-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-rf-` here and `kemrf-` on concept slugs.
 *
 * 6 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_RF_NOTES: Record<string, SubtopicNote> = {
  "kem-rf-relations": KEM_RF_RELATIONS_NOTE,
  "kem-rf-types": KEM_RF_TYPES_NOTE,
  "kem-rf-values": KEM_RF_VALUES_NOTE,
  "kem-rf-domain": KEM_RF_DOMAIN_NOTE,
  "kem-rf-range": KEM_RF_RANGE_NOTE,
  "kem-rf-composition": KEM_RF_COMPOSITION_NOTE,
};

export const KEM_RF_SLUGS = Object.keys(KEM_RF_NOTES);
