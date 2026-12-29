import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_NU_NUCLEUS_NOTE } from "./nucleus";
import { KEP_NU_REACTIONS_NOTE } from "./reactions";
import { KEP_NU_HALFLIFE_NOTE } from "./halflife";

export { KEP_NU_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/nuclei/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-nu-` here and `kepnu-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_NU_NOTES: Record<string, SubtopicNote> = {
  "kep-nu-nucleus": KEP_NU_NUCLEUS_NOTE,
  "kep-nu-reactions": KEP_NU_REACTIONS_NOTE,
  "kep-nu-halflife": KEP_NU_HALFLIFE_NOTE,
};

export const KEP_NU_SLUGS = Object.keys(KEP_NU_NOTES);
