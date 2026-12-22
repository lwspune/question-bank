import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_PC_ASIA_NOTE } from "./asia";
import { MT_SS_PC_EUROPE_NOTE } from "./europe";
import { MT_SS_PC_REVOLUTION_NOTE } from "./revolution";
import { MT_SS_PC_MANIA_NOTE } from "./mania";
import { MT_SS_PC_PUBLICATION_NOTE } from "./publication";
import { MT_SS_PC_CENSORSHIP_NOTE } from "./censorship";

export { MT_SS_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/print-culture-and-the-modern-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-pc-` here and `mtxpc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_PC_NOTES: Record<string, SubtopicNote> = {
  "mtx-pc-asia": MT_SS_PC_ASIA_NOTE,
  "mtx-pc-europe": MT_SS_PC_EUROPE_NOTE,
  "mtx-pc-revolution": MT_SS_PC_REVOLUTION_NOTE,
  "mtx-pc-mania": MT_SS_PC_MANIA_NOTE,
  "mtx-pc-publication": MT_SS_PC_PUBLICATION_NOTE,
  "mtx-pc-censorship": MT_SS_PC_CENSORSHIP_NOTE,
};

export const MT_SS_PC_SLUGS = Object.keys(MT_SS_PC_NOTES);
