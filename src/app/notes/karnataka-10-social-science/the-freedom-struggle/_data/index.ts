import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_FS_CONGRESS_NOTE } from "./congress";
import { KT_SS_FS_REVOLUTIONARIES_NOTE } from "./revolutionaries";
import { KT_SS_FS_GANDHIAN_NOTE } from "./gandhian";
import { KT_SS_FS_LEADERS_NOTE } from "./leaders";

export { KT_SS_FS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/the-freedom-struggle/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-fs-` here and `ktxfs-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_FS_NOTES: Record<string, SubtopicNote> = {
  "ktx-fs-congress": KT_SS_FS_CONGRESS_NOTE,
  "ktx-fs-revolutionaries": KT_SS_FS_REVOLUTIONARIES_NOTE,
  "ktx-fs-gandhian": KT_SS_FS_GANDHIAN_NOTE,
  "ktx-fs-leaders": KT_SS_FS_LEADERS_NOTE,
};

export const KT_SS_FS_SLUGS = Object.keys(KT_SS_FS_NOTES);
