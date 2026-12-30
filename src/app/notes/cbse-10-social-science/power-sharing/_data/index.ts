import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_PS_COUNTRIES_NOTE } from "./countries";
import { CT_SS_PS_MAJORITY_NOTE } from "./majority";
import { CT_SS_PS_BELGIUM_NOTE } from "./belgium";
import { CT_SS_PS_DESIRABLE_NOTE } from "./desirable";
import { CT_SS_PS_FORMS_NOTE } from "./forms";

export { CT_SS_PS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/power-sharing/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-ps-` here and `ctxps-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_PS_NOTES: Record<string, SubtopicNote> = {
  "ctx-ps-countries": CT_SS_PS_COUNTRIES_NOTE,
  "ctx-ps-majority": CT_SS_PS_MAJORITY_NOTE,
  "ctx-ps-belgium": CT_SS_PS_BELGIUM_NOTE,
  "ctx-ps-desirable": CT_SS_PS_DESIRABLE_NOTE,
  "ctx-ps-forms": CT_SS_PS_FORMS_NOTE,
};

export const CT_SS_PS_SLUGS = Object.keys(CT_SS_PS_NOTES);
