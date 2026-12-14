import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_BR_EXPANSION_NOTE } from "./expansion";
import { MPSCG_BR_ACTS_NOTE } from "./acts";
import { MPSCG_BR_LAND_NOTE } from "./land";
import { MPSCG_BR_ECONOMY_NOTE } from "./economy";
import { MPSCG_BR_TRANSPORT_NOTE } from "./transport";
import { MPSCG_BR_REVOLT_NOTE } from "./revolt";
import { MPSCG_BR_UPRISINGS_NOTE } from "./uprisings";

export { MPSCG_BRITISH_RULE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-history/british-rule/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-br-` here and `mpscgbr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/british-rule.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_BRITISH_RULE_NOTES: Record<string, SubtopicNote> = {
  "mpscg-br-expansion": MPSCG_BR_EXPANSION_NOTE,
  "mpscg-br-acts": MPSCG_BR_ACTS_NOTE,
  "mpscg-br-land": MPSCG_BR_LAND_NOTE,
  "mpscg-br-economy": MPSCG_BR_ECONOMY_NOTE,
  "mpscg-br-transport": MPSCG_BR_TRANSPORT_NOTE,
  "mpscg-br-revolt": MPSCG_BR_REVOLT_NOTE,
  "mpscg-br-uprisings": MPSCG_BR_UPRISINGS_NOTE,
};

export const MPSCG_BRITISH_RULE_SLUGS = Object.keys(MPSCG_BRITISH_RULE_NOTES);
