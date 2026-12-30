import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_CR_MARKETPLACE_NOTE } from "./marketplace";
import { CT_SS_CR_MOVEMENT_NOTE } from "./movement";
import { CT_SS_CR_RIGHTS_NOTE } from "./rights";
import { CT_SS_CR_FORWARD_NOTE } from "./forward";

export { CT_SS_CR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/consumer-rights/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-cr-` here and `ctxcr-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_CR_NOTES: Record<string, SubtopicNote> = {
  "ctx-cr-marketplace": CT_SS_CR_MARKETPLACE_NOTE,
  "ctx-cr-movement": CT_SS_CR_MOVEMENT_NOTE,
  "ctx-cr-rights": CT_SS_CR_RIGHTS_NOTE,
  "ctx-cr-forward": CT_SS_CR_FORWARD_NOTE,
};

export const CT_SS_CR_SLUGS = Object.keys(CT_SS_CR_NOTES);
