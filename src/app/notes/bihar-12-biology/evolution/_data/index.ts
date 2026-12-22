import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_EV_ORIGIN_NOTE } from "./origin";
import { BH_BI_EV_EVIDENCES_NOTE } from "./evidences";
import { BH_BI_EV_RADIATION_NOTE } from "./radiation";
import { BH_BI_EV_MECHANISM_NOTE } from "./mechanism";
import { BH_BI_EV_ACCOUNT_NOTE } from "./account";
import { BH_BI_EV_MAN_NOTE } from "./man";

export { BH_BI_EV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/evolution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-ev-` here and `bhbev-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_EV_NOTES: Record<string, SubtopicNote> = {
  "bhb-ev-origin": BH_BI_EV_ORIGIN_NOTE,
  "bhb-ev-evidences": BH_BI_EV_EVIDENCES_NOTE,
  "bhb-ev-radiation": BH_BI_EV_RADIATION_NOTE,
  "bhb-ev-mechanism": BH_BI_EV_MECHANISM_NOTE,
  "bhb-ev-account": BH_BI_EV_ACCOUNT_NOTE,
  "bhb-ev-man": BH_BI_EV_MAN_NOTE,
};

export const BH_BI_EV_SLUGS = Object.keys(BH_BI_EV_NOTES);
