import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_CT_ENERGY_NOTE } from "./energy";
import { BITC_CT_FIRSTLAW_NOTE } from "./firstlaw";

export { BITC_CT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/thermodynamics/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-ct-` here, `bitcct-` on concepts.
 */
export const BITC_CT_NOTES: Record<string, SubtopicNote> = {
  "bitc-ct-energy": BITC_CT_ENERGY_NOTE,
  "bitc-ct-firstlaw": BITC_CT_FIRSTLAW_NOTE,
};

export const BITC_CT_SLUGS = Object.keys(BITC_CT_NOTES);
