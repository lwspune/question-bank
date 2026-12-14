import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_EF_CHARGE_NOTE } from "./charge";
import { CUET_PH_EF_FIELD_NOTE } from "./field";
import { CUET_PH_EF_GAUSS_NOTE } from "./gauss";

export { CUET_PH_EF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/electric-charges-and-fields/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-ef-` here and `cuetpef-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/electric-charges-and-fields.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_EF_NOTES: Record<string, SubtopicNote> = {
  "cuetp-ef-charge": CUET_PH_EF_CHARGE_NOTE,
  "cuetp-ef-field": CUET_PH_EF_FIELD_NOTE,
  "cuetp-ef-gauss": CUET_PH_EF_GAUSS_NOTE,
};

export const CUET_PH_EF_SLUGS = Object.keys(CUET_PH_EF_NOTES);
