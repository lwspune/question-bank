import type { SubtopicNote } from "@/app/notes/_types";
import { HB9_MG_MATERIALS_NOTE } from "./materials";
import { HB9_MG_FIELD_NOTE } from "./field";

export { HB9_MAGNETISM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/homi-bhabha-9-physics/magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hb9-mg-` here and `hb9mg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/homi-bhabha/notes/plans/magnetism.ts). Order matches `subtopicOrder`.
 */
export const HB9_MAGNETISM_NOTES: Record<string, SubtopicNote> = {
  "hb9-mg-materials": HB9_MG_MATERIALS_NOTE,
  "hb9-mg-field": HB9_MG_FIELD_NOTE,
};

export const HB9_MAGNETISM_SLUGS = Object.keys(HB9_MAGNETISM_NOTES);
