import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SC_PS_NATURE_NOTE } from "./nature";
import { C2_SC_PS_AIMS_NOTE } from "./aims";
import { C2_SC_PS_UNDERSTANDING_NOTE } from "./understanding";
import { C2_SC_PS_INTEGRATED_NOTE } from "./integrated";
import { C2_SC_PS_OBSERVATION_NOTE } from "./observation";
import { C2_SC_PS_INNOVATION_NOTE } from "./innovation";
import { C2_SC_PS_TEXTBOOKS_NOTE } from "./textbooks";
import { C2_SC_PS_EVALUATION_NOTE } from "./evaluation";
import { C2_SC_PS_PROBLEMS_NOTE } from "./problems";

export { C2_SC_PS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-science/pedagogy-of-science/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2s-ps-` here and `c2sps-` on concept slugs.
 *
 * 9 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SC_PS_NOTES: Record<string, SubtopicNote> = {
  "c2s-ps-nature": C2_SC_PS_NATURE_NOTE,
  "c2s-ps-aims": C2_SC_PS_AIMS_NOTE,
  "c2s-ps-understanding": C2_SC_PS_UNDERSTANDING_NOTE,
  "c2s-ps-integrated": C2_SC_PS_INTEGRATED_NOTE,
  "c2s-ps-observation": C2_SC_PS_OBSERVATION_NOTE,
  "c2s-ps-innovation": C2_SC_PS_INNOVATION_NOTE,
  "c2s-ps-textbooks": C2_SC_PS_TEXTBOOKS_NOTE,
  "c2s-ps-evaluation": C2_SC_PS_EVALUATION_NOTE,
  "c2s-ps-problems": C2_SC_PS_PROBLEMS_NOTE,
};

export const C2_SC_PS_SLUGS = Object.keys(C2_SC_PS_NOTES);
