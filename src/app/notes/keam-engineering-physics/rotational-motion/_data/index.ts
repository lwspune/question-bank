import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_RM_CENTRE_NOTE } from "./centre";
import { KEP_RM_INERTIA_NOTE } from "./inertia";
import { KEP_RM_TORQUE_NOTE } from "./torque";
import { KEP_RM_MOMENTUM_NOTE } from "./momentum";

export { KEP_RM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/rotational-motion/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-rm-` here and `keprm-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_RM_NOTES: Record<string, SubtopicNote> = {
  "kep-rm-centre": KEP_RM_CENTRE_NOTE,
  "kep-rm-inertia": KEP_RM_INERTIA_NOTE,
  "kep-rm-torque": KEP_RM_TORQUE_NOTE,
  "kep-rm-momentum": KEP_RM_MOMENTUM_NOTE,
};

export const KEP_RM_SLUGS = Object.keys(KEP_RM_NOTES);
