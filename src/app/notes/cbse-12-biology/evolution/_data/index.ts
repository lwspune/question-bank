import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_EV_ORIGIN_NOTE } from "./origin";
import { CB_BI_EV_EVIDENCES_NOTE } from "./evidences";
import { CB_BI_EV_RADIATION_NOTE } from "./radiation";
import { CB_BI_EV_BIOLOGICAL_NOTE } from "./biological";
import { CB_BI_EV_MECHANISM_NOTE } from "./mechanism";
import { CB_BI_EV_HARDY_NOTE } from "./hardy";
import { CB_BI_EV_ACCOUNT_NOTE } from "./account";
import { CB_BI_EV_MAN_NOTE } from "./man";

export { CB_BI_EV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/evolution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-ev-` here and `cbbev-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_EV_NOTES: Record<string, SubtopicNote> = {
  "cbb-ev-origin": CB_BI_EV_ORIGIN_NOTE,
  "cbb-ev-evidences": CB_BI_EV_EVIDENCES_NOTE,
  "cbb-ev-radiation": CB_BI_EV_RADIATION_NOTE,
  "cbb-ev-biological": CB_BI_EV_BIOLOGICAL_NOTE,
  "cbb-ev-mechanism": CB_BI_EV_MECHANISM_NOTE,
  "cbb-ev-hardy": CB_BI_EV_HARDY_NOTE,
  "cbb-ev-account": CB_BI_EV_ACCOUNT_NOTE,
  "cbb-ev-man": CB_BI_EV_MAN_NOTE,
};

export const CB_BI_EV_SLUGS = Object.keys(CB_BI_EV_NOTES);
