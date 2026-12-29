import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_DF_GENERAL_NOTE } from "./general";
import { KEC_DF_COMPOUNDS_NOTE } from "./compounds";
import { KEC_DF_FBLOCK_NOTE } from "./fblock";

export { KEC_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/d-and-f-block/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-df-` here and `kecdf-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_DF_NOTES: Record<string, SubtopicNote> = {
  "kec-df-general": KEC_DF_GENERAL_NOTE,
  "kec-df-compounds": KEC_DF_COMPOUNDS_NOTE,
  "kec-df-fblock": KEC_DF_FBLOCK_NOTE,
};

export const KEC_DF_SLUGS = Object.keys(KEC_DF_NOTES);
