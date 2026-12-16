import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S2_EM_ECOSYSTEM_NOTE } from "./ecosystem";
import { SSC_S2_EM_CONSERVATION_NOTE } from "./conservation";
import { SSC_S2_EM_NOISE_NOTE } from "./noise";
import { SSC_S2_EM_BIODIVERSITY_NOTE } from "./biodiversity";

export { SSC_S2_EM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-2/environmental-management/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss2-em-` here and `ss2em-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S2_EM_NOTES: Record<string, SubtopicNote> = {
  "ss2-em-ecosystem": SSC_S2_EM_ECOSYSTEM_NOTE,
  "ss2-em-conservation": SSC_S2_EM_CONSERVATION_NOTE,
  "ss2-em-noise": SSC_S2_EM_NOISE_NOTE,
  "ss2-em-biodiversity": SSC_S2_EM_BIODIVERSITY_NOTE,
};

export const SSC_S2_EM_SLUGS = Object.keys(SSC_S2_EM_NOTES);
