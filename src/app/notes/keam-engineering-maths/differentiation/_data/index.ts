import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_DF_LIMIT_NOTE } from "./limit";
import { KEM_DF_MODULUS_NOTE } from "./modulus";
import { KEM_DF_RULES_NOTE } from "./rules";
import { KEM_DF_LOG_NOTE } from "./log";
import { KEM_DF_INVERSE_NOTE } from "./inverse";
import { KEM_DF_IMPLICIT_NOTE } from "./implicit";
import { KEM_DF_SECOND_NOTE } from "./second";

export { KEM_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/differentiation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-df-` here and `kemdf-` on concept slugs.
 *
 * 7 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_DF_NOTES: Record<string, SubtopicNote> = {
  "kem-df-limit": KEM_DF_LIMIT_NOTE,
  "kem-df-modulus": KEM_DF_MODULUS_NOTE,
  "kem-df-rules": KEM_DF_RULES_NOTE,
  "kem-df-log": KEM_DF_LOG_NOTE,
  "kem-df-inverse": KEM_DF_INVERSE_NOTE,
  "kem-df-implicit": KEM_DF_IMPLICIT_NOTE,
  "kem-df-second": KEM_DF_SECOND_NOTE,
};

export const KEM_DF_SLUGS = Object.keys(KEM_DF_NOTES);
