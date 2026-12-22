import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_EV_EVIDENCES_NOTE } from "./evidences";
import { RJ_BI_EV_RADIATION_NOTE } from "./radiation";
import { RJ_BI_EV_BIOLOGICAL_NOTE } from "./biological";
import { RJ_BI_EV_HARDY_NOTE } from "./hardy";
import { RJ_BI_EV_ACCOUNT_NOTE } from "./account";
import { RJ_BI_EV_MAN_NOTE } from "./man";

export { RJ_BI_EV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/evolution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-ev-` here and `rjbev-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_EV_NOTES: Record<string, SubtopicNote> = {
  "rjb-ev-evidences": RJ_BI_EV_EVIDENCES_NOTE,
  "rjb-ev-radiation": RJ_BI_EV_RADIATION_NOTE,
  "rjb-ev-biological": RJ_BI_EV_BIOLOGICAL_NOTE,
  "rjb-ev-hardy": RJ_BI_EV_HARDY_NOTE,
  "rjb-ev-account": RJ_BI_EV_ACCOUNT_NOTE,
  "rjb-ev-man": RJ_BI_EV_MAN_NOTE,
};

export const RJ_BI_EV_SLUGS = Object.keys(RJ_BI_EV_NOTES);
