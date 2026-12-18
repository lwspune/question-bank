import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GE_ME_SOLIDS_NOTE } from "./solids";
import { SSC_GE_ME_FRUSTUM_NOTE } from "./frustum";
import { SSC_GE_ME_ARC_NOTE } from "./arc";
import { SSC_GE_ME_SECTOR_NOTE } from "./sector";
import { SSC_GE_ME_COMBINED_NOTE } from "./combined";

export { SSC_GE_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geometry/mensuration/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssg-me-` here and `ssgme-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GE_ME_NOTES: Record<string, SubtopicNote> = {
  "ssg-me-solids": SSC_GE_ME_SOLIDS_NOTE,
  "ssg-me-frustum": SSC_GE_ME_FRUSTUM_NOTE,
  "ssg-me-arc": SSC_GE_ME_ARC_NOTE,
  "ssg-me-sector": SSC_GE_ME_SECTOR_NOTE,
  "ssg-me-combined": SSC_GE_ME_COMBINED_NOTE,
};

export const SSC_GE_ME_SLUGS = Object.keys(SSC_GE_ME_NOTES);
