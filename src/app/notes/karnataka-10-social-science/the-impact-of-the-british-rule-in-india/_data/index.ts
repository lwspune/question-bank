import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_IB_ADMIN_NOTE } from "./admin";
import { KT_SS_IB_LAND_NOTE } from "./land";
import { KT_SS_IB_EDUCATION_NOTE } from "./education";
import { KT_SS_IB_CONSTITUTION_NOTE } from "./constitution";

export { KT_SS_IB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/the-impact-of-the-british-rule-in-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-ib-` here and `ktxib-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_IB_NOTES: Record<string, SubtopicNote> = {
  "ktx-ib-admin": KT_SS_IB_ADMIN_NOTE,
  "ktx-ib-land": KT_SS_IB_LAND_NOTE,
  "ktx-ib-education": KT_SS_IB_EDUCATION_NOTE,
  "ktx-ib-constitution": KT_SS_IB_CONSTITUTION_NOTE,
};

export const KT_SS_IB_SLUGS = Object.keys(KT_SS_IB_NOTES);
