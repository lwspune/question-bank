import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_PY_KARTARI_NOTE } from "./kartari";
import { MPM_PY_KARMANI_NOTE } from "./karmani";
import { MPM_PY_BHAVE_NOTE } from "./bhave";
import { MPM_PY_SANKAR_NOTE } from "./sankar";

export { MPM_PY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/prayog/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-py-` here and `mpmpy-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_PY_NOTES: Record<string, SubtopicNote> = {
  "mpm-py-kartari": MPM_PY_KARTARI_NOTE,
  "mpm-py-karmani": MPM_PY_KARMANI_NOTE,
  "mpm-py-bhave": MPM_PY_BHAVE_NOTE,
  "mpm-py-sankar": MPM_PY_SANKAR_NOTE,
};

export const MPM_PY_SLUGS = Object.keys(MPM_PY_NOTES);
