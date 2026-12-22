import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_EV_ORIGIN_NOTE } from "./origin";
import { MP_BI_EV_THEORY_NOTE } from "./theory";
import { MP_BI_EV_RADIATION_NOTE } from "./radiation";
import { MP_BI_EV_MECHANISM_NOTE } from "./mechanism";
import { MP_BI_EV_HARDY_NOTE } from "./hardy";
import { MP_BI_EV_MAN_NOTE } from "./man";

export { MP_BI_EV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/evolution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-ev-` here and `mpbev-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_EV_NOTES: Record<string, SubtopicNote> = {
  "mpb-ev-origin": MP_BI_EV_ORIGIN_NOTE,
  "mpb-ev-theory": MP_BI_EV_THEORY_NOTE,
  "mpb-ev-radiation": MP_BI_EV_RADIATION_NOTE,
  "mpb-ev-mechanism": MP_BI_EV_MECHANISM_NOTE,
  "mpb-ev-hardy": MP_BI_EV_HARDY_NOTE,
  "mpb-ev-man": MP_BI_EV_MAN_NOTE,
};

export const MP_BI_EV_SLUGS = Object.keys(MP_BI_EV_NOTES);
