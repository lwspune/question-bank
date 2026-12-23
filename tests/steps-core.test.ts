/**
 * Step by step on the question card (owner 2026-12-23, migration 0374): a
 * question's stored solution as numbered steps, some held behind a quick
 * check. Drafts come from agents; this core decides what is saved and what the
 * card shows, so a bad draft can never reach a student.
 */
import { describe, expect, it } from "vitest";
import {
  buildStepSet,
  parseStoredSteps,
  stepCheckResult,
  stepAnswerWho,
  stepsEligible,
  type StepDraft,
} from "@/lib/steps/core";

const first = () => 0;

const CTX = {
  stem: "A body of mass 2 kg moves with speed 3 m/s. Find its kinetic energy.",
  context: null,
  correctLabel: "B",
  correctOptionText: "9 J",
  concepts: new Map([
    ["work-energy/kinetic-energy", "Kinetic energy"],
    ["work-energy/work-done", "Work done by a force"],
  ]),
};

function draft(over: Partial<StepDraft> = {}): StepDraft {
  return {
    id: "q1",
    steps: [
      { text: "Kinetic energy is \\(K = \\tfrac{1}{2}mv^2\\)." },
      {
        text: "Here \\(v^2 = 3^2 = 9\\).",
        check: {
          kind: "calculation",
          concept: "work-energy/kinetic-energy",
          question: "What is \\(v^2\\) when \\(v = 3\\) m/s?",
          right: "\\(9\\ \\text{m}^2/\\text{s}^2\\)",
          wrongs: [
            { text: "\\(6\\ \\text{m}^2/\\text{s}^2\\)", why: "you doubled 3 instead of squaring it." },
            { text: "\\(3\\ \\text{m}^2/\\text{s}^2\\)", why: "the speed has to be squared." },
          ],
        },
      },
      { text: "So \\(K = \\tfrac{1}{2} \\times 2 \\times 9\\) J." },
      { text: "Answer: (B) 9 J" },
    ],
    ...over,
  };
}

describe("buildStepSet", () => {
  it("keeps the steps, shuffles each check's options and remembers the right one", () => {
    const out = buildStepSet(draft(), { ...CTX, random: first });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.set.steps).toHaveLength(4);
    const check = out.set.steps[1].check!;
    expect(check.kind).toBe("calculation");
    expect(check.concept).toBe("work-energy/kinetic-energy");
    expect(check.conceptName).toBe("Kinetic energy");
    expect(check.options).toHaveLength(3);
    expect(check.options[check.right].why).toBeNull();
    expect(check.options[check.right].text).toContain("9");
    expect(out.set.steps[0].check).toBeNull();
    expect(out.checks).toBe(1);
  });

  it("starts each why line with a capital letter", () => {
    const out = buildStepSet(draft(), { ...CTX, random: first });
    if (!out.ok) throw new Error(out.error);
    const whys = out.set.steps[1].check!.options.map((o) => o.why).filter(Boolean);
    expect(whys).toEqual(expect.arrayContaining(["You doubled 3 instead of squaring it."]));
  });

  it("refuses fewer than 3 or more than 12 steps", () => {
    const d = draft();
    expect(buildStepSet({ ...d, steps: d.steps.slice(1, 3) }, CTX)).toMatchObject({ ok: false });
    const many = Array.from({ length: 13 }, (_, i) => ({ text: `Step ${i}.` }));
    many[2] = d.steps[1];
    expect(buildStepSet({ ...d, steps: many }, CTX)).toMatchObject({ ok: false });
  });

  it("refuses a set with no check or more than 4", () => {
    const d = draft();
    expect(buildStepSet({ ...d, steps: d.steps.map((s) => ({ text: s.text })) }, CTX)).toMatchObject({ ok: false });
    const c = d.steps[1].check!;
    const five = Array.from({ length: 6 }, (_, i) => ({ text: `Step ${i} works out \\(x_${i}\\).`, check: i > 0 ? { ...c, question: `What is \\(x_${i}\\)?` } : undefined }));
    five.push({ text: "Answer: (B) 9 J", check: undefined });
    expect(buildStepSet({ ...d, steps: five }, CTX)).toMatchObject({ ok: false });
  });

  it("refuses a check whose answer is already on screen: the stem or an earlier step", () => {
    const d = draft();
    const shown = structuredClone(d);
    shown.steps[0].text = "Kinetic energy is \\(K = \\tfrac{1}{2}mv^2\\), and \\(9\\ \\text{m}^2/\\text{s}^2\\) is \\(v^2\\).";
    expect(buildStepSet(shown, CTX)).toMatchObject({ ok: false, error: expect.stringMatching(/on screen/) });
    const inStem = structuredClone(d);
    inStem.steps[1].check!.right = "2 kg moves";
    expect(buildStepSet(inStem, CTX)).toMatchObject({ ok: false, error: expect.stringMatching(/on screen/) });
  });

  it("refuses a check that just asks the question's own answer", () => {
    const d = structuredClone(draft());
    d.steps[1].check!.right = "9 J";
    expect(buildStepSet(d, CTX)).toMatchObject({ ok: false, error: expect.stringMatching(/question's answer/) });
  });

  it("refuses an MCQ whose last step does not give the keyed option", () => {
    const d = structuredClone(draft());
    d.steps[3].text = "Answer: (C) 18 J";
    expect(buildStepSet(d, CTX)).toMatchObject({ ok: false, error: expect.stringMatching(/last step/) });
    // A written question has no option to name.
    expect(buildStepSet(d, { ...CTX, correctLabel: null, correctOptionText: null }).ok).toBe(true);
  });

  it("refuses an unknown kind, a concept outside the chapter, broken maths and repeated options", () => {
    const bad = (f: (d: StepDraft) => void) => {
      const d = structuredClone(draft());
      f(d);
      return buildStepSet(d, CTX);
    };
    expect(bad((d) => ((d.steps[1].check as { kind: string }).kind = "trick"))).toMatchObject({ ok: false });
    expect(bad((d) => (d.steps[1].check!.concept = "optics/lens"))).toMatchObject({ ok: false });
    expect(bad((d) => (d.steps[2].text = "So \\(K = \\tfrac{1}{2 \\times 9\\)."))).toMatchObject({ ok: false });
    expect(bad((d) => (d.steps[1].check!.wrongs[0].text = d.steps[1].check!.right))).toMatchObject({ ok: false });
    expect(bad((d) => (d.steps[1].check!.wrongs = d.steps[1].check!.wrongs.slice(0, 1)))).toMatchObject({ ok: false });
  });

  it("allows no concept only when the question's chapter has none", () => {
    const d = structuredClone(draft());
    d.steps[1].check!.concept = null;
    expect(buildStepSet(d, CTX)).toMatchObject({ ok: false });
    expect(buildStepSet(d, { ...CTX, concepts: new Map() }).ok).toBe(true);
  });

  it("refuses a step that is too long", () => {
    const d = structuredClone(draft());
    d.steps[2].text = "x".repeat(901);
    expect(buildStepSet(d, CTX)).toMatchObject({ ok: false });
  });
});

describe("parseStoredSteps", () => {
  it("reads back a built set and rejects anything else", () => {
    const out = buildStepSet(draft(), CTX);
    if (!out.ok) throw new Error(out.error);
    expect(parseStoredSteps(JSON.parse(JSON.stringify(out.set)))).toEqual(out.set);
    expect(parseStoredSteps(null)).toBeNull();
    expect(parseStoredSteps({ steps: [{ text: 1 }] })).toBeNull();
    expect(parseStoredSteps({ steps: [{ text: "a", check: { kind: "formula", question: "q", options: [], right: 0 } }] })).toBeNull();
  });
});

describe("stepCheckResult", () => {
  const out = buildStepSet(draft(), { ...CTX, random: first });
  if (!out.ok) throw new Error(out.error);
  const set = out.set;
  const right = set.steps[1].check!.right;
  it("grades a pick on a step that has a check", () => {
    expect(stepCheckResult(set, 1, right)).toBe("right");
    expect(stepCheckResult(set, 1, (right + 1) % 3)).toBe("wrong");
    expect(stepCheckResult(set, 1, -1)).toBe("skip");
  });
  it("returns null for a step with no check, a step past the end, or a bad pick", () => {
    expect(stepCheckResult(set, 0, 0)).toBeNull();
    expect(stepCheckResult(set, 9, 0)).toBeNull();
    expect(stepCheckResult(set, 1, 3)).toBeNull();
    expect(stepCheckResult(set, 1, 1.5)).toBeNull();
  });
});

describe("stepAnswerWho", () => {
  it("is the account when signed in, else the device", () => {
    expect(stepAnswerWho("u1", "d1")).toBe("u:u1");
    expect(stepAnswerWho(null, "d1")).toBe("d:d1");
    expect(stepAnswerWho(null, null)).toBeNull();
  });
});

describe("stepsEligible", () => {
  it("covers HSC 12 and CBSE 12 Physics, Chemistry and Mathematics only", () => {
    expect(stepsEligible("Maharashtra HSC Class 12", "Physics")).toBe(true);
    expect(stepsEligible("CBSE Class 12", "Mathematics")).toBe(true);
    expect(stepsEligible("CBSE Class 12", "Biology")).toBe(false);
    expect(stepsEligible("MHT-CET", "Physics")).toBe(false);
    expect(stepsEligible(null, "Physics")).toBe(false);
  });
});
