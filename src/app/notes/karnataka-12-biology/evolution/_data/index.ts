import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_EV_ORIGIN_NOTE } from "./origin";
import { KA_BI_EV_EVIDENCES_NOTE } from "./evidences";
import { KA_BI_EV_RADIATION_NOTE } from "./radiation";
import { KA_BI_EV_BIOLOGICAL_NOTE } from "./biological";
import { KA_BI_EV_MECHANISM_NOTE } from "./mechanism";
import { KA_BI_EV_HARDY_NOTE } from "./hardy";
import { KA_BI_EV_ACCOUNT_NOTE } from "./account";
import { KA_BI_EV_MAN_NOTE } from "./man";

export { KA_BI_EV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/evolution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-ev-` here and `kabev-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_EV_NOTES: Record<string, SubtopicNote> = {
  "kab-ev-origin": KA_BI_EV_ORIGIN_NOTE,
  "kab-ev-evidences": KA_BI_EV_EVIDENCES_NOTE,
  "kab-ev-radiation": KA_BI_EV_RADIATION_NOTE,
  "kab-ev-biological": KA_BI_EV_BIOLOGICAL_NOTE,
  "kab-ev-mechanism": KA_BI_EV_MECHANISM_NOTE,
  "kab-ev-hardy": KA_BI_EV_HARDY_NOTE,
  "kab-ev-account": KA_BI_EV_ACCOUNT_NOTE,
  "kab-ev-man": KA_BI_EV_MAN_NOTE,
};

export const KA_BI_EV_SLUGS = Object.keys(KA_BI_EV_NOTES);
