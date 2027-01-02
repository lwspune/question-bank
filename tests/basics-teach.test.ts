/** What teaches a missed idea (owner, 2027-01-02): the lesson's video, else the Learn lesson, else our note. */
import { describe, expect, it } from "vitest";
import ideaLessons from "@/lib/basics/ideaLessons.json";
import { ideaLesson, lessonKey, teachFor, TEACH_LABEL, type LiveLesson } from "@/lib/basics/teach";

const MATCHED = "hscm-ve-section/hscmve-division"; // -> mh-hsc-12-maths, vectors/section-formula
const live = (seconds: number | null): Map<string, LiveLesson> => new Map([["vectors/section-formula", { title: "Section formula", seconds }]]);

describe("teachFor", () => {
  it("the video comes first", () => {
    expect(teachFor(MATCHED, live(354))).toEqual({
      kind: "watch",
      target: { chapter: "vectors", concept: "section-formula", course: "mh-hsc-12-maths" },
      title: "Section formula",
      minutes: 6,
    });
  });
  it("then the lesson", () => {
    expect(teachFor(MATCHED, live(null)).kind).toBe("learn");
  });
  it("then the note: no lesson covers it, it is not matched yet, or its lesson is no longer live", () => {
    expect(teachFor("cbp-ef-coulomb/cbpef-contact", live(354))).toEqual({ kind: "read" });
    expect(teachFor("no-such/idea", live(354))).toEqual({ kind: "read" });
    expect(teachFor(MATCHED, new Map())).toEqual({ kind: "read" });
  });
  it("never says 0 minutes", () => {
    expect(teachFor(MATCHED, live(12))).toMatchObject({ minutes: 1 });
  });
  it("names the link by what opens", () => {
    expect(TEACH_LABEL).toEqual({ watch: "Watch", learn: "Learn", read: "Read" });
  });
});

describe("ideaLesson", () => {
  it("tells an idea no lesson covers (null) from one not matched yet (undefined)", () => {
    expect(ideaLesson("cbp-ef-coulomb/cbpef-contact")).toBeNull();
    expect(ideaLesson("no-such/idea")).toBeUndefined();
    expect(ideaLesson("toString")).toBeUndefined();
  });
  it("reads every row of the file", () => {
    for (const concept of Object.keys(ideaLessons)) {
      const l = ideaLesson(concept);
      if (l) expect(lessonKey(l)).toMatch(/^[a-z0-9-]+\/[a-z0-9-]+$/);
      else expect(l, concept).toBeNull();
    }
  });
});
