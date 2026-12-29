import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_CT_FIRSTLAW_NOTE } from "./firstlaw";
import { KCC_CT_ENTHALPY_NOTE } from "./enthalpy";

export { KCC_CT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/thermodynamics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-ct-` here and `kccct-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_CT_NOTES: Record<string, SubtopicNote> = {
  "kcc-ct-firstlaw": KCC_CT_FIRSTLAW_NOTE,
  "kcc-ct-enthalpy": KCC_CT_ENTHALPY_NOTE,
};

export const KCC_CT_SLUGS = Object.keys(KCC_CT_NOTES);
