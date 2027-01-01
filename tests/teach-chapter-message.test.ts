/**
 * The "Teach me" buttons (2026-11-21, owner-approved mockup): /me's "Your weak
 * spots", the mock result's "Where your next marks are" and V's own "Teach me a
 * chapter" open V with one typed request, which V answers with chapter_overview
 * starting from the student's waiting mistakes. Pure core: src/lib/chat/teachChapter.ts.
 */
import { describe, it, expect } from "vitest";
import { answersTeachPick, examOfPlace, teachChapterMessage, teachPickNote } from "@/lib/chat/teachChapter";
import { isAskVTextDetail } from "@/lib/chat/askVEvent";

describe("teachChapterMessage", () => {
  // 2026-11-23 (owner): "Start from what I got wrong" read as confusing in the student's own bubble.
  // V starts from their mistakes anyway (chapter_overview), so the message just asks for the chapter.
  it("names the chapter and the exam, and nothing else", () => {
    expect(teachChapterMessage({ chapter: "Vectors", place: "Mathematics · MHT-CET" })).toBe("Teach me Vectors for MHT-CET.");
  });

  it("from a mock result topic: starts with that topic", () => {
    expect(teachChapterMessage({ chapter: "Vectors", exam: "MHT-CET", startWith: "Dot Product, Angle, and Perpendicularity" })).toBe(
      "Teach me Vectors for MHT-CET, starting with Dot Product, Angle, and Perpendicularity, where I lost marks."
    );
  });

  it("an exam given outright wins over the place", () => {
    expect(teachChapterMessage({ chapter: "Probability", exam: "NDA", place: "Mathematics · MHT-CET" })).toBe(
      "Teach me Probability for NDA."
    );
  });

  it("no exam known: the chapter alone", () => {
    expect(teachChapterMessage({ chapter: "Vectors", place: "Mathematics" })).toBe("Teach me Vectors.");
  });

  it("is always a message V's window accepts, however long the names", () => {
    const msg = teachChapterMessage({ chapter: "A".repeat(200), exam: "B".repeat(80), startWith: "C".repeat(150) });
    expect(isAskVTextDetail({ message: msg })).toBe(true);
  });
});

describe("examOfPlace", () => {
  it("reads the exam after the subject", () => {
    expect(examOfPlace("Mathematics · MHT-CET")).toBe("MHT-CET");
    expect(examOfPlace("Physics · Maharashtra HSC Class 12")).toBe("Maharashtra HSC Class 12");
  });

  it("a place with no exam, or none at all, gives null", () => {
    expect(examOfPlace("Mathematics")).toBeNull();
    expect(examOfPlace("")).toBeNull();
    expect(examOfPlace(undefined)).toBeNull();
  });
});

// 2027-01-01 (owner's screenshot): "Teach me a chapter", then "MHTCET vectors" typed instead of a button
// tapped. V was sent those two words alone and answered with links.
describe("a chapter typed after \"Which one?\"", () => {
  const pick = { role: "assistant" as const, teachPick: [{}] };
  const user = { role: "user" as const };

  it("counts only as the very next message", () => {
    expect(answersTeachPick([user, pick])).toBe(true);
    expect(answersTeachPick([user, pick, user, { role: "assistant" }])).toBe(false);
    expect(answersTeachPick([user, { role: "assistant" }])).toBe(false);
    expect(answersTeachPick([])).toBe(false);
  });

  it("still counts when V added a line of its own under it", () => {
    expect(answersTeachPick([user, pick, { role: "assistant" }])).toBe(true);
  });

  it("the note asks for the lesson, and leaves anything else to be answered as usual", () => {
    const note = teachPickNote();
    expect(note).toContain("Which one?");
    expect(note).toContain("chapter_overview");
    expect(note).toMatch(/anything else/i);
  });
});
