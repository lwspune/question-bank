/** V+ teaches an idea in short steps (lib/plus/teach): how it moves, and that every written one is fit to show. */
import { describe, expect, it } from "vitest";
import katex from "katex";
import { VECTORS_NOTES } from "@/app/notes/mht-cet-maths/vectors/_data";
import { mathClosed } from "@/lib/chat/checkLine";
import { figureShapes, parseFigure } from "@/lib/visuals/figure";
import type { PlusEvent } from "@/lib/plus/session";
import { maths, step, stepDone, tapsOn, teachAt, teachText, teaching } from "@/lib/plus/teach/core";
import { getTeaching } from "@/lib/plus/teach";

const two = teaching("Keep this.", step("One.", "Q1?", "yes", [["no", "Not no."], ["maybe", "Not maybe."]], "Simply one."), step("Two.", "Q2?", "up", [["down", "Not down."], ["left", "Not left."]], "Simply two."));
const tap = (at: number, option: number): PlusEvent => ({ kind: "teach", ref: "l", step: at, label: "ABC"[option], correct: option === two.steps[at].right, reason: null });
const wrongs = (at: number) => [0, 1, 2].filter((i) => i !== two.steps[at].right);

describe("moving through it", () => {
  it("waits on a step until it is right, or missed twice", () => {
    expect(teachAt(two, [])).toBe(0);
    expect(teachAt(two, [tap(0, wrongs(0)[0])])).toBe(0);
    expect(teachAt(two, [tap(0, wrongs(0)[0]), tap(0, two.steps[0].right)])).toBe(1);
    expect(teachAt(two, [tap(0, wrongs(0)[0]), tap(0, wrongs(0)[1])])).toBe(1);
    expect(teachAt(two, [tap(0, two.steps[0].right), tap(1, two.steps[1].right)])).toBe(2);
  });
  it("reads only its own taps", () => {
    const other: PlusEvent = { kind: "pick", ref: "q", label: "A", correct: true, reason: null };
    expect(tapsOn([other, tap(1, 2)], 0)).toEqual([]);
    expect(tapsOn([other, tap(1, 2)], 1)).toEqual([2]);
    expect(stepDone(two.steps[0], [])).toBe(false);
  });
  it("tells the AI what was read and what was missed, nothing ahead", () => {
    const t = teachText(two, [tap(0, wrongs(0)[0])]);
    expect(t).toContain(`They first said: ${two.steps[0].options[wrongs(0)[0]].text}`);
    expect(t).not.toContain("Two.");
  });
  it("writes the short forms as LaTeX", () => {
    expect(maths("If $@a = 2#i$ then")).toBe("If \\(\\vec{a} = 2\\hat{i}\\) then");
  });
});

const IDEAS = Object.entries(VECTORS_NOTES).flatMap(([topic, n]) => n.concepts.map((c) => `${topic}/${c.slug}`));

describe("every Vectors idea", () => {
  it("is found, and an idea with none written is null", async () => {
    expect(await getTeaching("no-topic/x")).toBeNull();
    expect(await getTeaching("toString/x")).toBeNull();
    expect(await getTeaching("dot-product/x")).toBeNull();
    const missing: string[] = [];
    for (const i of IDEAS) if (!(await getTeaching(i))) missing.push(i);
    expect(missing).toEqual([]);
  });
  it.each(IDEAS)("%s is short, and everything in it can be drawn", async (idea) => {
    const t = (await getTeaching(idea))!;
    expect(t.steps.length).toBeGreaterThanOrEqual(3);
    expect(t.steps.length).toBeLessThanOrEqual(4);
    expect(new Set(t.steps.map((s) => s.ask)).size).toBe(t.steps.length);
    const shown = [t.keep, ...t.steps.flatMap((s) => [s.say, s.ask, s.simpler, ...s.options.flatMap((o) => [o.text, o.why ?? ""])])];
    for (const s of shown) {
      expect(s, s).not.toMatch(/[\u2014\u2013$]|\s--\s|@|#/);
      expect(mathClosed(s), s).toBe(true);
      for (const [, tex] of s.matchAll(/\\\((.+?)\\\)/g)) katex.renderToString(tex, { throwOnError: true });
      // Maths left outside its marks.
      expect(s.replace(/\\\(.+?\\\)/g, ""), s).not.toMatch(/[\\^_]/);
    }
    // Read without the LaTeX words: a message is a few lines on a phone.
    const words = (s: string) => s.replace(/\\[a-zA-Z]+|[{}\\]/g, "").length;
    for (const s of t.steps) {
      expect(words(s.say), s.say).toBeLessThanOrEqual(330);
      expect(words(s.simpler), s.simpler).toBeLessThanOrEqual(300);
      expect(words(s.ask), s.ask).toBeLessThanOrEqual(200);
      expect(s.options).toHaveLength(3);
      expect(s.options.filter((o) => o.why === null)).toEqual([s.options[s.right]]);
      expect(new Set(s.options.map((o) => o.text.replace(/\s/g, ""))).size).toBe(3);
      if (s.figure) {
        const f = parseFigure(s.figure);
        expect("error" in f ? f.error : null).toBeNull();
        if (!("error" in f)) expect(figureShapes(f).shapes.length).toBeGreaterThan(0);
      }
    }
    expect(words(t.keep)).toBeLessThanOrEqual(200);
  });
  it("does not keep the right answer in one place", async () => {
    const at = [0, 0, 0];
    for (const i of IDEAS) for (const s of (await getTeaching(i))!.steps) at[s.right]++;
    const all = at[0] + at[1] + at[2];
    for (const n of at) expect(n / all).toBeGreaterThan(0.2);
  });
});
