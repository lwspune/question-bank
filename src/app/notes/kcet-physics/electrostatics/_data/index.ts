import type { SubtopicNote } from "@/app/notes/_types";
import { KCP_ES_CHARGES_NOTE } from "./charges";
import { KCP_ES_GAUSS_NOTE } from "./gauss";
import { KCP_ES_POTENTIAL_NOTE } from "./potential";
import { KCP_ES_CAPACITORS_NOTE } from "./capacitors";

export { KCP_ES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-physics/electrostatics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcp-es-` here and `kcpes-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCP_ES_NOTES: Record<string, SubtopicNote> = {
  "kcp-es-charges": KCP_ES_CHARGES_NOTE,
  "kcp-es-gauss": KCP_ES_GAUSS_NOTE,
  "kcp-es-potential": KCP_ES_POTENTIAL_NOTE,
  "kcp-es-capacitors": KCP_ES_CAPACITORS_NOTE,
};

export const KCP_ES_SLUGS = Object.keys(KCP_ES_NOTES);
