import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_EC_ECOLOGY_NOTE } from "./ecology";
import { MPSCS_EC_ECOSYSTEMS_NOTE } from "./ecosystems";

export { MPSCS_ECOLOGY_AND_ECOSYSTEMS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-environment/ecology-and-ecosystems/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ec-` here and `mpscsec-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/ecology-and-ecosystems.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_ECOLOGY_AND_ECOSYSTEMS_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ec-ecology": MPSCS_EC_ECOLOGY_NOTE,
  "mpscs-ec-ecosystems": MPSCS_EC_ECOSYSTEMS_NOTE,
};

export const MPSCS_ECOLOGY_AND_ECOSYSTEMS_SLUGS = Object.keys(MPSCS_ECOLOGY_AND_ECOSYSTEMS_NOTES);
