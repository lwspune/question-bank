import type { SubtopicNote } from "@/app/notes/_types";
import { BITE_GR_VOICE_NOTE } from "./voice";
import { BITE_GR_USAGE_NOTE } from "./usage";
import { BITE_GR_TRANSFORMATION_NOTE } from "./transformation";

export { BITE_GR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-english/grammar-and-usage/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bite-gr-` here, `bitegr-` on concepts.
 */
export const BITE_GR_NOTES: Record<string, SubtopicNote> = {
  "bite-gr-voice": BITE_GR_VOICE_NOTE,
  "bite-gr-usage": BITE_GR_USAGE_NOTE,
  "bite-gr-transformation": BITE_GR_TRANSFORMATION_NOTE,
};

export const BITE_GR_SLUGS = Object.keys(BITE_GR_NOTES);
