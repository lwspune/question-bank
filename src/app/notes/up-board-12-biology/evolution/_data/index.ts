import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_EV_ORIGIN_NOTE } from "./origin";
import { UP_BI_EV_THEORY_NOTE } from "./theory";
import { UP_BI_EV_EVIDENCES_NOTE } from "./evidences";
import { UP_BI_EV_RADIATION_NOTE } from "./radiation";
import { UP_BI_EV_BIOLOGICAL_NOTE } from "./biological";
import { UP_BI_EV_MECHANISM_NOTE } from "./mechanism";
import { UP_BI_EV_HARDY_NOTE } from "./hardy";
import { UP_BI_EV_MAN_NOTE } from "./man";

export { UP_BI_EV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/evolution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-ev-` here and `upbev-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_EV_NOTES: Record<string, SubtopicNote> = {
  "upb-ev-origin": UP_BI_EV_ORIGIN_NOTE,
  "upb-ev-theory": UP_BI_EV_THEORY_NOTE,
  "upb-ev-evidences": UP_BI_EV_EVIDENCES_NOTE,
  "upb-ev-radiation": UP_BI_EV_RADIATION_NOTE,
  "upb-ev-biological": UP_BI_EV_BIOLOGICAL_NOTE,
  "upb-ev-mechanism": UP_BI_EV_MECHANISM_NOTE,
  "upb-ev-hardy": UP_BI_EV_HARDY_NOTE,
  "upb-ev-man": UP_BI_EV_MAN_NOTE,
};

export const UP_BI_EV_SLUGS = Object.keys(UP_BI_EV_NOTES);
