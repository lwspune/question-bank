import type { SubtopicNote } from "@/app/notes/_types";
import { BITE_VO_SYNONYMS_NOTE } from "./synonyms";
import { BITE_VO_ANTONYMS_NOTE } from "./antonyms";
import { BITE_VO_ONE_WORD_NOTE } from "./one-word";
import { BITE_VO_IDIOMS_NOTE } from "./idioms";

export { BITE_VO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-english/vocabulary/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bite-vo-` here, `bitevo-` on concepts.
 */
export const BITE_VO_NOTES: Record<string, SubtopicNote> = {
  "bite-vo-synonyms": BITE_VO_SYNONYMS_NOTE,
  "bite-vo-antonyms": BITE_VO_ANTONYMS_NOTE,
  "bite-vo-one-word": BITE_VO_ONE_WORD_NOTE,
  "bite-vo-idioms": BITE_VO_IDIOMS_NOTE,
};

export const BITE_VO_SLUGS = Object.keys(BITE_VO_NOTES);
