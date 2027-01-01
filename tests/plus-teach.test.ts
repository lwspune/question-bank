/** V+ teaches an idea in short steps (lib/plus/teach): how it moves, and that every written one is fit to show. */
import { describe, expect, it } from "vitest";
import { MHTCET_APPLICATIONS_OF_DEFINITE_INTEGRAL_NOTES } from "@/app/notes/mht-cet-maths/applications-of-definite-integral/_data";
import { APPLICATIONS_OF_DERIVATIVE_NOTES } from "@/app/notes/mht-cet-maths/applications-of-derivative/_data";
import { BINOMIAL_DISTRIBUTION_NOTES } from "@/app/notes/mht-cet-maths/binomial-distribution/_data";
import { MHTCET_CIRCLE_NOTES } from "@/app/notes/mht-cet-maths/circle/_data";
import { MHTCET_COMPLEX_NUMBERS_NOTES } from "@/app/notes/mht-cet-maths/complex-numbers/_data";
import { MHTCET_CONICS_NOTES } from "@/app/notes/mht-cet-maths/conic-sections/_data";
import { MHTCET_DEFINITE_INTEGRATION_NOTES } from "@/app/notes/mht-cet-maths/definite-integration/_data";
import { MHTCET_DETERMINANTS_MATRICES_NOTES } from "@/app/notes/mht-cet-maths/determinants-and-matrices/_data";
import { DIFFERENTIAL_EQUATIONS_NOTES } from "@/app/notes/mht-cet-maths/differential-equations/_data";
import { DIFFERENTIATION_NOTES } from "@/app/notes/mht-cet-maths/differentiation/_data";
import { INDEFINITE_INTEGRATION_NOTES } from "@/app/notes/mht-cet-maths/indefinite-integration/_data";
import { MHTCET_LIMITS_NOTES } from "@/app/notes/mht-cet-maths/limits/_data";
import { LINE_AND_PLANE_NOTES } from "@/app/notes/mht-cet-maths/line-and-plane/_data";
import { MHTCET_LPP_NOTES } from "@/app/notes/mht-cet-maths/linear-programming/_data";
import { MATHEMATICAL_LOGIC_NOTES } from "@/app/notes/mht-cet-maths/mathematical-logic/_data";
import { MHTCET_DISPERSION_NOTES } from "@/app/notes/mht-cet-maths/measures-of-dispersion/_data";
import { MHTCET_PAIR_OF_LINES_NOTES } from "@/app/notes/mht-cet-maths/pair-of-straight-lines/_data";
import { MHTCET_PNC_NOTES } from "@/app/notes/mht-cet-maths/permutations-and-combinations/_data";
import { PROBABILITY_DISTRIBUTION_NOTES } from "@/app/notes/mht-cet-maths/probability-distribution/_data";
import { MHTCET_SRF_NOTES } from "@/app/notes/mht-cet-maths/sets-relations-and-functions/_data";
import { MHTCET_STRAIGHT_LINE_NOTES } from "@/app/notes/mht-cet-maths/straight-line/_data";
import { MHTCET_TRIG_FUNCTIONS_NOTES } from "@/app/notes/mht-cet-maths/trigonometric-functions/_data";
import { MHTCET_TRIG2_NOTES } from "@/app/notes/mht-cet-maths/trigonometry-ii/_data";
import { VECTORS_NOTES } from "@/app/notes/mht-cet-maths/vectors/_data";
import type { PlusEvent } from "@/lib/plus/session";
import { maths, step, stepDone, tapsOn, teachAt, teachText, teaching } from "@/lib/plus/teach/core";
import { getTeaching } from "@/lib/plus/teach";
import { teachingFaults } from "@/lib/plus/teach/rules";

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
    const t = teachText(two, [tap(0, wrongs(0)[0])], 0);
    expect(t).toContain(`They first said: ${two.steps[0].options[wrongs(0)[0]].text}`);
    expect(t).not.toContain("Two.");
  });
  it("writes the short forms as LaTeX", () => {
    expect(maths("If $@a = 2#i$ then")).toBe("If \\(\\vec{a} = 2\\hat{i}\\) then");
  });
});

const CHAPTERS = [MHTCET_APPLICATIONS_OF_DEFINITE_INTEGRAL_NOTES, APPLICATIONS_OF_DERIVATIVE_NOTES, BINOMIAL_DISTRIBUTION_NOTES, MHTCET_CIRCLE_NOTES, MHTCET_COMPLEX_NUMBERS_NOTES, MHTCET_CONICS_NOTES, MHTCET_DEFINITE_INTEGRATION_NOTES, MHTCET_DETERMINANTS_MATRICES_NOTES, DIFFERENTIAL_EQUATIONS_NOTES, DIFFERENTIATION_NOTES, INDEFINITE_INTEGRATION_NOTES, MHTCET_LIMITS_NOTES, LINE_AND_PLANE_NOTES, MHTCET_LPP_NOTES, MATHEMATICAL_LOGIC_NOTES, MHTCET_DISPERSION_NOTES, MHTCET_PAIR_OF_LINES_NOTES, MHTCET_PNC_NOTES, PROBABILITY_DISTRIBUTION_NOTES, MHTCET_SRF_NOTES, MHTCET_STRAIGHT_LINE_NOTES, MHTCET_TRIG_FUNCTIONS_NOTES, MHTCET_TRIG2_NOTES, VECTORS_NOTES];
const IDEAS = CHAPTERS.flatMap((notes) => Object.entries(notes).flatMap(([topic, n]) => n.concepts.map((c) => `${topic}/${c.slug}`)));

describe("every MHT-CET Maths idea", () => {
  it("is found, and an idea with none written is null", async () => {
    expect(IDEAS.length).toBeGreaterThan(570);
    expect(await getTeaching("no-topic/x")).toBeNull();
    expect(await getTeaching("toString/x")).toBeNull();
    expect(await getTeaching("dot-product/x")).toBeNull();
    const missing: string[] = [];
    for (const i of IDEAS) if (!(await getTeaching(i))) missing.push(i);
    expect(missing).toEqual([]);
  });
  it.each(IDEAS)("%s is short, and everything in it can be drawn", async (idea) => {
    expect(teachingFaults((await getTeaching(idea))!)).toEqual([]);
  });
  it("does not keep the right answer in one place", async () => {
    const at = [0, 0, 0];
    for (const i of IDEAS) for (const s of (await getTeaching(i))!.steps) at[s.right]++;
    const all = at[0] + at[1] + at[2];
    for (const n of at) expect(n / all).toBeGreaterThan(0.25);
  });
});
