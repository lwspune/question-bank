import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_KT_GAS_NOTE } from "./gas";
import { KEP_KT_SPEED_NOTE } from "./speed";
import { KEP_KT_FREEDOM_NOTE } from "./freedom";
import { KEP_KT_PATH_NOTE } from "./path";

export { KEP_KT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/kinetic-theory/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-kt-` here and `kepkt-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_KT_NOTES: Record<string, SubtopicNote> = {
  "kep-kt-gas": KEP_KT_GAS_NOTE,
  "kep-kt-speed": KEP_KT_SPEED_NOTE,
  "kep-kt-freedom": KEP_KT_FREEDOM_NOTE,
  "kep-kt-path": KEP_KT_PATH_NOTE,
};

export const KEP_KT_SLUGS = Object.keys(KEP_KT_NOTES);
