import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_ME_LINES_NOTE } from "./lines";
import { BT_SC_ME_WIRE_NOTE } from "./wire";
import { BT_SC_ME_FORCE_NOTE } from "./force";
import { BT_SC_ME_MOTOR_NOTE } from "./motor";
import { BT_SC_ME_INDUCTION_NOTE } from "./induction";
import { BT_SC_ME_GENERATOR_NOTE } from "./generator";
import { BT_SC_ME_CIRCUITS_NOTE } from "./circuits";

export { BT_SC_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/magnetic-effects-of-electric-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-me-` here and `btsme-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_ME_NOTES: Record<string, SubtopicNote> = {
  "bts-me-lines": BT_SC_ME_LINES_NOTE,
  "bts-me-wire": BT_SC_ME_WIRE_NOTE,
  "bts-me-force": BT_SC_ME_FORCE_NOTE,
  "bts-me-motor": BT_SC_ME_MOTOR_NOTE,
  "bts-me-induction": BT_SC_ME_INDUCTION_NOTE,
  "bts-me-generator": BT_SC_ME_GENERATOR_NOTE,
  "bts-me-circuits": BT_SC_ME_CIRCUITS_NOTE,
};

export const BT_SC_ME_SLUGS = Object.keys(BT_SC_ME_NOTES);
