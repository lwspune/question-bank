import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_PC_BOOKS_NOTE } from "./books";
import { CT_SS_PC_EUROPE_NOTE } from "./europe";
import { CT_SS_PC_REVOLUTION_NOTE } from "./revolution";
import { CT_SS_PC_MANIA_NOTE } from "./mania";
import { CT_SS_PC_CENTURY_NOTE } from "./century";
import { CT_SS_PC_INDIA_NOTE } from "./india";
import { CT_SS_PC_REFORM_NOTE } from "./reform";
import { CT_SS_PC_PUBLICATION_NOTE } from "./publication";
import { CT_SS_PC_CENSORSHIP_NOTE } from "./censorship";

export { CT_SS_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/print-culture-and-the-modern-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-pc-` here and `ctxpc-` on concept slugs.
 *
 * 9 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_PC_NOTES: Record<string, SubtopicNote> = {
  "ctx-pc-books": CT_SS_PC_BOOKS_NOTE,
  "ctx-pc-europe": CT_SS_PC_EUROPE_NOTE,
  "ctx-pc-revolution": CT_SS_PC_REVOLUTION_NOTE,
  "ctx-pc-mania": CT_SS_PC_MANIA_NOTE,
  "ctx-pc-century": CT_SS_PC_CENTURY_NOTE,
  "ctx-pc-india": CT_SS_PC_INDIA_NOTE,
  "ctx-pc-reform": CT_SS_PC_REFORM_NOTE,
  "ctx-pc-publication": CT_SS_PC_PUBLICATION_NOTE,
  "ctx-pc-censorship": CT_SS_PC_CENSORSHIP_NOTE,
};

export const CT_SS_PC_SLUGS = Object.keys(CT_SS_PC_NOTES);
