import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_ME_MINERALS_NOTE } from "./minerals";
import { CT_SS_ME_OCCURRENCE_NOTE } from "./occurrence";
import { CT_SS_ME_FERROUS_NOTE } from "./ferrous";
import { CT_SS_ME_NONMETALLIC_NOTE } from "./nonmetallic";
import { CT_SS_ME_CONSERVATION_NOTE } from "./conservation";
import { CT_SS_ME_CONVENTIONAL_NOTE } from "./conventional";
import { CT_SS_ME_NONCONVENTIONAL_NOTE } from "./nonconventional";

export { CT_SS_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/minerals-and-energy-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-me-` here and `ctxme-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_ME_NOTES: Record<string, SubtopicNote> = {
  "ctx-me-minerals": CT_SS_ME_MINERALS_NOTE,
  "ctx-me-occurrence": CT_SS_ME_OCCURRENCE_NOTE,
  "ctx-me-ferrous": CT_SS_ME_FERROUS_NOTE,
  "ctx-me-nonmetallic": CT_SS_ME_NONMETALLIC_NOTE,
  "ctx-me-conservation": CT_SS_ME_CONSERVATION_NOTE,
  "ctx-me-conventional": CT_SS_ME_CONVENTIONAL_NOTE,
  "ctx-me-nonconventional": CT_SS_ME_NONCONVENTIONAL_NOTE,
};

export const CT_SS_ME_SLUGS = Object.keys(CT_SS_ME_NOTES);
