// Copied from Concept Ladder (src/lessons/navigation.test.ts, afca8bf).
import { describe, expect, it } from "vitest";
import { type Position, backward, fillWith, footerSlots, forward, offersStart, inPlaceLesson, placeLine, pointsOf, startAt } from "@/lib/learn/lesson/navigation";

// hook (no points), idea (3 points), formal-1 (2 points), worked-1 (no points)
const slides = [{ kind: "hook" }, { kind: "points", points: ["a", "b", "c"] }, { kind: "points", points: ["d", "e"] }, { kind: "worked" }] as const;
const at = (index: number, shown: number): Position => ({ index, shown });

describe("slide navigation with points", () => {
  it("counts a slide's points; other slides have none", () => {
    expect(slides.map(pointsOf)).toEqual([0, 3, 2, 0]);
  });

  it("enters a points slide with its first point shown", () => {
    expect(forward(slides, at(0, 0))).toEqual(at(1, 1));
    expect(startAt(slides, 1)).toEqual(at(1, 1));
  });

  it("shows the next point before moving on, then moves to the next slide", () => {
    expect(forward(slides, at(1, 1))).toEqual(at(1, 2));
    expect(forward(slides, at(1, 2))).toEqual(at(1, 3));
    expect(forward(slides, at(1, 3))).toEqual(at(2, 1));
    expect(forward(slides, at(2, 2))).toEqual(at(3, 0));
  });

  it("goes back a point at a time, then to the previous slide shown whole", () => {
    expect(backward(slides, at(1, 3))).toEqual(at(1, 2));
    expect(backward(slides, at(1, 1))).toEqual(at(0, 0));
    expect(backward(slides, at(2, 1))).toEqual(at(1, 3));
    expect(backward(slides, at(3, 0))).toEqual(at(2, 2));
  });

  it("stays put at either end", () => {
    expect(backward(slides, at(0, 0))).toEqual(at(0, 0));
    expect(forward(slides, at(3, 0))).toEqual(at(3, 0));
  });
});

describe("the first slide's Start button", () => {
  const can = { isFilled: false, begun: false };

  it("offers Start on the first slide before the learner begins, on every device", () => {
    expect(offersStart(at(0, 0), can)).toBe(true);
    expect(offersStart(at(0, 1), can)).toBe(true);
  });

  it("offers Next once the learner has begun, or the lesson already fills the screen", () => {
    expect(offersStart(at(0, 0), { ...can, begun: true })).toBe(false);
    expect(offersStart(at(0, 0), { ...can, isFilled: true })).toBe(false);
  });

  it("offers Next on any later slide (a returning learner opens on the questions)", () => {
    expect(offersStart(at(3, 0), can)).toBe(false);
  });
});

describe("filling the screen", () => {
  it("uses the browser's full screen where it works", () => {
    expect(fillWith(true)).toBe("fullscreen");
  });

  it("covers the page instead where it does not (iPhone Safari allows full screen only for video)", () => {
    expect(fillWith(false)).toBe("cover");
  });
});

// The full-screen frame (2026-12-24, owner: "don't lose the height"): the concept links take the
// footer's idle slots instead of a row of their own, and the place rides in the header.
describe("footer slots in the full-screen frame", () => {
  const before = { href: "/learn/lesson/c/a", label: "Earlier concept" };
  const after = { href: "/learn/lesson/c/z", label: "Later concept" };
  const edges = { before, after };

  it("uses the buttons wherever they can move", () => {
    expect(footerSlots({ canGoBack: true, canGoOn: true, filled: true, edges })).toEqual({ left: { kind: "previous" }, right: { kind: "next" } });
  });

  it("puts the previous concept where a greyed-out Previous would sit (first slide)", () => {
    expect(footerSlots({ canGoBack: false, canGoOn: true, filled: true, edges }).left).toEqual({ kind: "concept", link: before });
  });

  it("puts the next concept where Next would sit, once the deck has no more slides", () => {
    expect(footerSlots({ canGoBack: true, canGoOn: false, filled: true, edges }).right).toEqual({ kind: "concept", link: after });
  });

  it("keeps today's buttons on the page: the concept links sit under the stage there", () => {
    expect(footerSlots({ canGoBack: false, canGoOn: false, filled: false, edges })).toEqual({ left: { kind: "previous" }, right: { kind: "none" } });
  });

  it("falls back to the buttons where the concept has no neighbour", () => {
    expect(footerSlots({ canGoBack: false, canGoOn: false, filled: true, edges: {} })).toEqual({ left: { kind: "previous" }, right: { kind: "none" } });
  });
});

describe("the frame's place line", () => {
  it("names the concept's place and the slide", () => {
    expect(placeLine({ index: 3, total: 27 }, 0, 14)).toBe("Concept 3 of 27 · 1/14");
  });

  it("names only the slide where the concept has no place in a course", () => {
    expect(placeLine(null, 13, 14)).toBe("14/14");
  });
});

describe("inPlaceLesson", () => {
  const plain = { filled: true, modified: false };

  it("loads another lesson in place while the lesson fills the screen", () => {
    expect(inPlaceLesson("/learn/lesson/systematics/nomenclature?course=neet-biology", plain)).toEqual({
      chapter: "systematics",
      concept: "nomenclature",
      course: "neet-biology",
      href: "/learn/lesson/systematics/nomenclature?course=neet-biology",
    });
  });

  it("keeps the whole address, so a refresher's ?from= survives", () => {
    expect(inPlaceLesson("/learn/lesson/a/b?course=c&from=d", plain)?.href).toBe("/learn/lesson/a/b?course=c&from=d");
  });

  it("leaves links alone outside full screen", () => {
    expect(inPlaceLesson("/learn/lesson/a/b", { filled: false, modified: false })).toBeNull();
  });

  it("leaves a link opened with Ctrl, Cmd or Shift alone", () => {
    expect(inPlaceLesson("/learn/lesson/a/b", { filled: true, modified: true })).toBeNull();
  });

  it("leaves anything that is not a lesson alone", () => {
    expect(inPlaceLesson("/learn/course/nda-maths/algebra", plain)).toBeNull();
    expect(inPlaceLesson("/store", plain)).toBeNull();
    expect(inPlaceLesson("https://example.com/learn/lesson/a/b", plain)).toBeNull();
    expect(inPlaceLesson(null, plain)).toBeNull();
  });
});
