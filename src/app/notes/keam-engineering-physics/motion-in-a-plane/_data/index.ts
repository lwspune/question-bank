import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_MP_VECTORS_NOTE } from "./vectors";
import { KEP_MP_VELOCITY_NOTE } from "./velocity";
import { KEP_MP_PROJECTILE_NOTE } from "./projectile";
import { KEP_MP_CIRCULAR_NOTE } from "./circular";

export { KEP_MP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/motion-in-a-plane/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-mp-` here and `kepmp-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_MP_NOTES: Record<string, SubtopicNote> = {
  "kep-mp-vectors": KEP_MP_VECTORS_NOTE,
  "kep-mp-velocity": KEP_MP_VELOCITY_NOTE,
  "kep-mp-projectile": KEP_MP_PROJECTILE_NOTE,
  "kep-mp-circular": KEP_MP_CIRCULAR_NOTE,
};

export const KEP_MP_SLUGS = Object.keys(KEP_MP_NOTES);
