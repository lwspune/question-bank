import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_DN_EMISSION_NOTE } from "./emission";
import { KEP_DN_EINSTEIN_NOTE } from "./einstein";
import { KEP_DN_DEBROGLIE_NOTE } from "./debroglie";

export { KEP_DN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/dual-nature-of-radiation-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-dn-` here and `kepdn-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_DN_NOTES: Record<string, SubtopicNote> = {
  "kep-dn-emission": KEP_DN_EMISSION_NOTE,
  "kep-dn-einstein": KEP_DN_EINSTEIN_NOTE,
  "kep-dn-debroglie": KEP_DN_DEBROGLIE_NOTE,
};

export const KEP_DN_SLUGS = Object.keys(KEP_DN_NOTES);
