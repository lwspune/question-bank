/** /dashboard/basics-gaps: which video to make next, and the ideas no lesson covers (owner, 2027-01-02). */
import { describe, expect, it } from "vitest";
import { buildGaps, type Miss } from "@/lib/basics/gaps";
import type { LiveLesson } from "@/lib/basics/teach";

const A = "hscm-ve-section/hscmve-division"; // section-formula
const B = "hscm-ve-section/hscmve-centroid"; // section-formula too
const C = "hscm-ve-types/hscmve-magnitude"; // vectors-in-space
const NONE = "cbp-ef-coulomb/cbpef-contact"; // read, no lesson covers it
const NEW = "new-topic/new-idea"; // not matched yet
const names = new Map([A, B, C, NONE, NEW].map((c) => [c, { name: `name ${c}`, chapterId: "x", chapter: "Ch", place: "Exam Subject" }]));
const lessons = (video: string[] = []): Map<string, LiveLesson> =>
  new Map(["vectors/section-formula", "vectors/vectors-in-space"].map((k) => [k, { title: k, seconds: video.includes(k) ? 300 : null }]));
const m = (userId: string, concept: string): Miss => ({ userId, concept });
const noted = () => true;

describe("buildGaps", () => {
  it("counts each student once for a lesson, over all its ideas, most students first", () => {
    const g = buildGaps([m("1", C), m("1", A), m("1", B), m("2", B), m("2", B)], names, lessons(), noted);
    expect(g.videos.map((v) => [v.title, v.students, v.ideas.length])).toEqual([
      ["vectors/section-formula", 2, 2],
      ["vectors/vectors-in-space", 1, 1],
    ]);
  });
  it("leaves out a lesson that has its video", () => {
    const g = buildGaps([m("1", A), m("1", C)], names, lessons(["vectors/section-formula"]), noted);
    expect(g.videos.map((v) => v.title)).toEqual(["vectors/vectors-in-space"]);
    expect(g.withVideo).toBe(1);
  });
  it("lists ideas with no lesson, and says which are only waiting to be matched", () => {
    const g = buildGaps([m("1", NONE), m("1", NEW), m("2", NEW)], names, lessons(), noted);
    expect(g.noLesson.map((i) => [i.concept, i.students, i.why])).toEqual([
      [NEW, 2, "not_matched"],
      [NONE, 1, "no_lesson"],
    ]);
    expect(g.videos).toEqual([]);
  });
  it("puts an idea with nothing at all first", () => {
    const g = buildGaps([m("1", NEW), m("2", NEW), m("1", NONE)], names, lessons(), (c) => c !== NONE);
    expect(g.noLesson.map((i) => [i.concept, i.why])).toEqual([[NONE, "nothing"], [NEW, "not_matched"]]);
  });
  it("leaves out an idea no live check carries any more, and treats a lesson taken down as none", () => {
    const g = buildGaps([m("1", "gone/idea"), m("1", A)], names, new Map(), noted);
    expect(g.videos).toEqual([]);
    expect(g.noLesson.map((i) => [i.concept, i.why])).toEqual([[A, "no_lesson"]]);
  });
});
