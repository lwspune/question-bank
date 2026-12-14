import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_AN_PREHISTORY_NOTE } from "./prehistory";
import { MPSCS_AN_VEDIC_NOTE } from "./vedic";
import { MPSCS_AN_MAURYAS_NOTE } from "./mauryas";
import { MPSCS_AN_GUPTAS_NOTE } from "./guptas";
import { MPSCS_AN_CULTURE_NOTE } from "./culture";

export { MPSCS_ANCIENT_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-history/ancient-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-an-` here and `mpscsan-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/ancient-india.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_ANCIENT_INDIA_NOTES: Record<string, SubtopicNote> = {
  "mpscs-an-prehistory": MPSCS_AN_PREHISTORY_NOTE,
  "mpscs-an-vedic": MPSCS_AN_VEDIC_NOTE,
  "mpscs-an-mauryas": MPSCS_AN_MAURYAS_NOTE,
  "mpscs-an-guptas": MPSCS_AN_GUPTAS_NOTE,
  "mpscs-an-culture": MPSCS_AN_CULTURE_NOTE,
};

export const MPSCS_ANCIENT_INDIA_SLUGS = Object.keys(MPSCS_ANCIENT_INDIA_NOTES);
