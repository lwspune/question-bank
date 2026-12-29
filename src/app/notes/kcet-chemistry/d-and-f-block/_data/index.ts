import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_DF_CONFIG_NOTE } from "./config";
import { KCC_DF_COMPOUNDS_NOTE } from "./compounds";

export { KCC_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/d-and-f-block/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-df-` here and `kccdf-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_DF_NOTES: Record<string, SubtopicNote> = {
  "kcc-df-config": KCC_DF_CONFIG_NOTE,
  "kcc-df-compounds": KCC_DF_COMPOUNDS_NOTE,
};

export const KCC_DF_SLUGS = Object.keys(KCC_DF_NOTES);
