import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_ME_LINES_NOTE } from "./lines";
import { RT_SC_ME_WIRE_NOTE } from "./wire";
import { RT_SC_ME_SOLENOID_NOTE } from "./solenoid";
import { RT_SC_ME_FORCE_NOTE } from "./force";
import { RT_SC_ME_DOMESTIC_NOTE } from "./domestic";

export { RT_SC_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/magnetic-effects-of-electric-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-me-` here and `rtsme-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_ME_NOTES: Record<string, SubtopicNote> = {
  "rts-me-lines": RT_SC_ME_LINES_NOTE,
  "rts-me-wire": RT_SC_ME_WIRE_NOTE,
  "rts-me-solenoid": RT_SC_ME_SOLENOID_NOTE,
  "rts-me-force": RT_SC_ME_FORCE_NOTE,
  "rts-me-domestic": RT_SC_ME_DOMESTIC_NOTE,
};

export const RT_SC_ME_SLUGS = Object.keys(RT_SC_ME_NOTES);
