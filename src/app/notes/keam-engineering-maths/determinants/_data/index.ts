import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_DT_EXPAND_NOTE } from "./expand";
import { KEM_DT_PROPERTIES_NOTE } from "./properties";
import { KEM_DT_RULES_NOTE } from "./rules";
import { KEM_DT_SYSTEMS_NOTE } from "./systems";

export { KEM_DT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/determinants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-dt-` here and `kemdt-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_DT_NOTES: Record<string, SubtopicNote> = {
  "kem-dt-expand": KEM_DT_EXPAND_NOTE,
  "kem-dt-properties": KEM_DT_PROPERTIES_NOTE,
  "kem-dt-rules": KEM_DT_RULES_NOTE,
  "kem-dt-systems": KEM_DT_SYSTEMS_NOTE,
};

export const KEM_DT_SLUGS = Object.keys(KEM_DT_NOTES);
