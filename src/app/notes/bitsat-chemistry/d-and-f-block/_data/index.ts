import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_DF_COMPOUNDS_NOTE } from "./compounds";

export { BITC_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/d-and-f-block/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-df-` here, `bitcdf-` on concepts.
 */
export const BITC_DF_NOTES: Record<string, SubtopicNote> = {
  "bitc-df-compounds": BITC_DF_COMPOUNDS_NOTE,
};

export const BITC_DF_SLUGS = Object.keys(BITC_DF_NOTES);
