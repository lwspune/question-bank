import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S1_MT_PROPERTIES_NOTE } from "./properties";
import { SSC_S1_MT_REACTIVITY_NOTE } from "./reactivity";
import { SSC_S1_MT_ORES_NOTE } from "./ores";
import { SSC_S1_MT_EXTRACTION_NOTE } from "./extraction";
import { SSC_S1_MT_CORROSION_NOTE } from "./corrosion";

export { SSC_S1_MT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-1/metallurgy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss1-mt-` here and `ss1mt-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S1_MT_NOTES: Record<string, SubtopicNote> = {
  "ss1-mt-properties": SSC_S1_MT_PROPERTIES_NOTE,
  "ss1-mt-reactivity": SSC_S1_MT_REACTIVITY_NOTE,
  "ss1-mt-ores": SSC_S1_MT_ORES_NOTE,
  "ss1-mt-extraction": SSC_S1_MT_EXTRACTION_NOTE,
  "ss1-mt-corrosion": SSC_S1_MT_CORROSION_NOTE,
};

export const SSC_S1_MT_SLUGS = Object.keys(SSC_S1_MT_NOTES);
