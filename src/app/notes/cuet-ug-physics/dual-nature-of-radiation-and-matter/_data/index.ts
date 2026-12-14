import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_DN_PHOTOELECTRIC_NOTE } from "./photoelectric";
import { CUET_PH_DN_MATTER_WAVES_NOTE } from "./matter-waves";

export { CUET_PH_DN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/dual-nature-of-radiation-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-dn-` here and `cuetpdn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/dual-nature-of-radiation-and-matter.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_DN_NOTES: Record<string, SubtopicNote> = {
  "cuetp-dn-photoelectric": CUET_PH_DN_PHOTOELECTRIC_NOTE,
  "cuetp-dn-matter-waves": CUET_PH_DN_MATTER_WAVES_NOTE,
};

export const CUET_PH_DN_SLUGS = Object.keys(CUET_PH_DN_NOTES);
