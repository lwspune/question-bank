import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_ME_LINES_NOTE } from "./lines";
import { KT_SC_ME_WIRE_NOTE } from "./wire";
import { KT_SC_ME_SOLENOID_NOTE } from "./solenoid";
import { KT_SC_ME_FORCE_NOTE } from "./force";
import { KT_SC_ME_INDUCTION_NOTE } from "./induction";
import { KT_SC_ME_DOMESTIC_NOTE } from "./domestic";

export { KT_SC_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/magnetic-effects-of-electric-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-me-` here and `ktsme-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_ME_NOTES: Record<string, SubtopicNote> = {
  "kts-me-lines": KT_SC_ME_LINES_NOTE,
  "kts-me-wire": KT_SC_ME_WIRE_NOTE,
  "kts-me-solenoid": KT_SC_ME_SOLENOID_NOTE,
  "kts-me-force": KT_SC_ME_FORCE_NOTE,
  "kts-me-induction": KT_SC_ME_INDUCTION_NOTE,
  "kts-me-domestic": KT_SC_ME_DOMESTIC_NOTE,
};

export const KT_SC_ME_SLUGS = Object.keys(KT_SC_ME_NOTES);
