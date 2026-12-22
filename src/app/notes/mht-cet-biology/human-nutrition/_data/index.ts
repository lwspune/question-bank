import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_HN_CANAL_NOTE } from "./canal";
import { CET_BI_HN_HISTOLOGY_NOTE } from "./histology";
import { CET_BI_HN_GLANDS_NOTE } from "./glands";
import { CET_BI_HN_DIGESTION_NOTE } from "./digestion";
import { CET_BI_HN_ABSORPTION_NOTE } from "./absorption";
import { CET_BI_HN_DISORDERS_NOTE } from "./disorders";

export { CET_BI_HN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/human-nutrition/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-hn-` here and `cetbhn-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_HN_NOTES: Record<string, SubtopicNote> = {
  "cetb-hn-canal": CET_BI_HN_CANAL_NOTE,
  "cetb-hn-histology": CET_BI_HN_HISTOLOGY_NOTE,
  "cetb-hn-glands": CET_BI_HN_GLANDS_NOTE,
  "cetb-hn-digestion": CET_BI_HN_DIGESTION_NOTE,
  "cetb-hn-absorption": CET_BI_HN_ABSORPTION_NOTE,
  "cetb-hn-disorders": CET_BI_HN_DISORDERS_NOTE,
};

export const CET_BI_HN_SLUGS = Object.keys(CET_BI_HN_NOTES);
