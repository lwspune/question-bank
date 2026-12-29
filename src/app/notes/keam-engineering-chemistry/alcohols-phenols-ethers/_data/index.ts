import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_AL_ALCOHOLS_NOTE } from "./alcohols";
import { KEC_AL_REACTIONS_NOTE } from "./reactions";
import { KEC_AL_PHENOLS_NOTE } from "./phenols";
import { KEC_AL_ETHERS_NOTE } from "./ethers";

export { KEC_AL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/alcohols-phenols-ethers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-al-` here and `kecal-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_AL_NOTES: Record<string, SubtopicNote> = {
  "kec-al-alcohols": KEC_AL_ALCOHOLS_NOTE,
  "kec-al-reactions": KEC_AL_REACTIONS_NOTE,
  "kec-al-phenols": KEC_AL_PHENOLS_NOTE,
  "kec-al-ethers": KEC_AL_ETHERS_NOTE,
};

export const KEC_AL_SLUGS = Object.keys(KEC_AL_NOTES);
