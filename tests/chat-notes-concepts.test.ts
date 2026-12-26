/**
 * The notes concept index V's explain_concept tool searches: one entry per concept card of every
 * notes chapter. Since 2026-12-26 V builds it from the published chapter summaries
 * (src/lib/notes/chapterMetaSource.ts); tests/notes-chapter-meta.test.ts proves that equals
 * notesConceptIndex over the registry, for every chapter.
 */
import { describe, it, expect } from "vitest";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { compactNotesConcepts, expandNotesConcepts, notesConceptIndex } from "@/lib/chat/conceptSearch";

describe("notes concept index", () => {
  it("the compact form expands back to exactly the entries it was made from", () => {
    const entries = notesConceptIndex(NOTES_CHAPTERS).slice(0, 300);
    expect(expandNotesConcepts(compactNotesConcepts(entries))).toEqual(entries);
  });

  it("names each card's exam, chapter key, subtopic and concept", () => {
    const one = notesConceptIndex([
      {
        subjectRoute: "nda-physics",
        chapterSlug: "sound",
        examName: "NDA",
        notes: {
          "sound-basics": { title: "Sound Basics", concepts: [{ slug: "speed-of-sound", name: "Speed of sound" }] },
        },
      },
    ]);
    expect(one).toEqual([
      { key: "nda-physics/sound", subtopic: "sound-basics", concept: "speed-of-sound", name: "Speed of sound", subtopicTitle: "Sound Basics", examName: "NDA" },
    ]);
  });
});
