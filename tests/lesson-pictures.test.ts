import { describe, expect, it } from "vitest";
import { PLAY_SECONDS, barTiming, bars, dial, drives, labelsThatDoNotFit, motion, moverTiming, pictureAlt, pictureOpen, race, road, stretch, withAnswer } from "@/lib/lessons/pictures";
import { flattenSession } from "@/lib/lessons/session";
import { LESSON_SESSIONS } from "@/lib/lessons/registry";
import type { Slide } from "@/lib/lessons/types";

describe("building a picture", () => {
  it("lays the parts of one road end to end, by their size", () => {
    const p = stretch("A", "B", [[1, "x", 2], [3, "y", 1, "note"]]);
    expect(p.legs).toEqual([
      { from: 0, to: 0.25, label: "x", time: 2, note: undefined },
      { from: 0.25, to: 1, label: "y", time: 1, note: "note" },
    ]);
    expect(p.oneRow).toBe(true);
  });
  it("says in words what it draws", () => {
    expect(pictureAlt(road("A", "B", ["30 km/h", 2], ["20 km/h", 3]))).toBe("A road from A to B. Going: 30 km/h. Coming back: 20 km/h.");
    expect(pictureAlt(stretch("A", "B", [[1, "3 km/h", 1, "¼"], [3, "y", 1]]))).toBe("A road from A to B in 2 parts: 3 km/h (¼), y.");
    expect(pictureAlt(race("A", "B", ["4 km/h", 3], ["3 km/h", 4]))).toBe("A road from A to B, two trips side by side: 4 km/h; 3 km/h.");
    expect(pictureAlt(bars(["Trip", [[2, "2 h", "at 30"], [3, "3 h"]]]))).toBe("Bars drawn to scale. Trip: 2 h (at 30), 3 h.");
  });
});

describe("a picture never gives the answer away", () => {
  const p = withAnswer(bars(["", [[1, "1 h"]]]));
  const cases: [Slide, number][] = [
    [{ kind: "try", title: "T", prompt: "p", answer: "a", picture: p }, 1],
    [{ kind: "mistake", title: "T", wrong: "w", right: "r", picture: p }, 1],
    [{ kind: "question", questionId: "q", picture: p }, 2],
    [{ kind: "worked", title: "T", prompt: "p", steps: ["1", "2"], answer: "a", picture: p }, 3],
  ];
  it.each(cases)("%o opens at %i", (slide, at) => {
    expect(pictureOpen(slide, at - 1)).toBe(false);
    expect(pictureOpen(slide, at)).toBe(true);
  });
  it("shows any other picture from the start, and none when there is none", () => {
    expect(pictureOpen({ kind: "question", questionId: "q", picture: road("A", "B", ["x", 1], ["y", 1]) }, 0)).toBe(true);
    expect(pictureOpen({ kind: "question", questionId: "q" }, 2)).toBe(false);
  });
});

describe("moving", () => {
  it("drives each leg for its share of the time, so a slower leg looks slower", () => {
    expect(drives(road("A", "B", ["30 km/h", 2], ["20 km/h", 3]))).toEqual([{ at: [0, 1, 1, 0], leg: [0, 0, 1, 1], keyTimes: [0, 0.4, 0.4, 1] }]);
    expect(drives(stretch("A", "B", [[1, "x", 1], [1, "y", 3]]))).toEqual([{ at: [0, 0.5, 0.5, 1], leg: [0, 0, 0, 0], keyTimes: [0, 0.25, 0.25, 1] }]);
  });
  it("runs a race side by side: one dot each, the last one home at the end", () => {
    expect(drives(race("A", "B", ["fast", 3], ["slow", 4]))).toEqual([
      { at: [0, 0, 1, 1], leg: [0, 0, 0, 0], keyTimes: [0, 0, 0.75, 1] },
      { at: [0, 0, 1, 1], leg: [1, 1, 1, 1], keyTimes: [0, 0, 1, 1] },
    ]);
  });
  it("times each mover against the longest of them", () => {
    const p = motion(360, { marks: [[150, "150 km"]] }, ["A", 0, 150, 0, 3], ["B", 360, 150, 1, 4]);
    expect(moverTiming(p, 0)).toEqual([0, 0, 0.75, 1]);
    expect(moverTiming(p, 1)).toEqual([0, 0.25, 1, 1]);
    expect(pictureAlt(p)).toBe("Moving picture, to scale. A goes right. B goes left. Marked: 150 km.");
  });
  it("says which way the dots and hands of a dial go", () => {
    expect(pictureAlt(dial([[0, "Start"]], ["5 m/s", 0, 1.5], ["3 m/s", 0, -0.5]))).toBe("A circle, moving to scale. 5 m/s: 1.5 turns clockwise. 3 m/s: 0.5 turns anticlockwise. Marked: Start.");
  });
  it("holds a late starter back, so leaving late and arriving on time looks like it", () => {
    const [usual, late] = drives(race("A", "B", ["usual", 60], ["faster", 40, 20]));
    expect(usual.keyTimes).toEqual([0, 0, 1, 1]);
    expect(late.keyTimes).toEqual([0, 1 / 3, 1, 1]);
  });
  it("fills the bars one after another, every row at the same rate", () => {
    const p = bars(["a", [[1, ""], [3, ""]]], ["b", [[2, ""]]]);
    expect(barTiming(p, 0, 1)).toEqual({ delay: PLAY_SECONDS / 4, duration: (PLAY_SECONDS * 3) / 4 });
    expect(barTiming(p, 1, 0)).toEqual({ delay: 0, duration: PLAY_SECONDS / 2 });
  });
  it("ends within the five seconds WCAG allows without a pause button", () => {
    expect(PLAY_SECONDS).toBeLessThanOrEqual(5);
  });
});

describe("labels", () => {
  it("names one too long for its part", () => {
    expect(labelsThatDoNotFit(bars(["", [[1, "far too long a label"], [9, "ok"]]]))).toEqual(["far too long a label"]);
  });
});

describe.each(LESSON_SESSIONS.map((s) => [s.slug, s] as const))("pictures in %s", (_slug, s) => {
  const slides = flattenSession(s).map((x) => x.slide);
  const pictures = slides.flatMap((x) => ("picture" in x && x.picture ? [x.picture] : []));
  it("has one on at least half the slides that can carry one (owner, 2026-12-31)", () => {
    const canCarry = slides.filter((x) => x.kind !== "recap" && x.kind !== "homework");
    expect(pictures.length).toBeGreaterThanOrEqual(canCarry.length / 2);
  });
  it("drives at the speeds it prints", () => {
    for (const p of pictures) {
      if (p.kind === "motion") {
        const pace = p.movers.flatMap((m) => {
          const speed = Number(/([\d.]+) (?:km\/h|m\/s)/.exec(m.label)?.[1]);
          return Number.isNaN(speed) || m.from === m.to ? [] : [Math.abs(m.to - m.from) / (m.end - m.start) / speed];
        });
        for (const k of pace) expect(k / pace[0], pictureAlt(p)).toBeCloseTo(1, 1);
      }
      if (p.kind !== "road") continue;
      const speeds = p.legs.map((l) => Number(/([\d.]+) km\/h$/.exec(l.label)?.[1]));
      if (speeds.some(Number.isNaN)) continue;
      const scale = p.legs.map((l, i) => (l.to - l.from) / l.time / speeds[i]);
      for (const k of scale) expect(k / scale[0], pictureAlt(p)).toBeCloseTo(1, 5);
    }
  });
  it("fits every label", () => {
    expect(pictures.flatMap(labelsThatDoNotFit)).toEqual([]);
  });
});
