/**
 * Step by step on the question card (owner 2026-12-23, migration 0374): a
 * question's stored solution as numbered steps, some held behind a quick
 * check. Drafts come from agents; this core decides what is saved and what the
 * card shows, so a bad draft can never reach a student.
 */
import { describe, expect, it } from "vitest";
import {
  buildBankCheck,
  buildStepSet,
  parseStoredSteps,
  resolveStepSet,
  sharedIdsOf,
  type SharedCheck,
  stepCheckResult,
  stepAnswerWho,
  stepsEligible,
  STEP_BY_STEP_SUBJECTS,
  STEPS_V_FACT,
  type StepDraft,
  type StepCheck,
  type CheckDraft,
} from "@/lib/steps/core";

const first = () => 0;
/** A stored check the test built inline, and a draft check the test wrote inline. */
const own = (c: unknown) => c as StepCheck;
const dc = (c: unknown) => c as CheckDraft;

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
    const check = own(out.set.steps[1].check);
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
    const whys = own(out.set.steps[1].check).options.map((o) => o.why).filter(Boolean);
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
    const c = dc(d.steps[1].check);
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
    dc(inStem.steps[1].check).right = "2 kg moves";
    expect(buildStepSet(inStem, CTX)).toMatchObject({ ok: false, error: expect.stringMatching(/on screen/) });
  });

  it("refuses a check that just asks the question's own answer", () => {
    const d = structuredClone(draft());
    dc(d.steps[1].check).right = "9 J";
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
    expect(bad((d) => (dc(d.steps[1].check).concept = "optics/lens"))).toMatchObject({ ok: false });
    expect(bad((d) => (d.steps[2].text = "So \\(K = \\tfrac{1}{2 \\times 9\\)."))).toMatchObject({ ok: false });
    expect(bad((d) => (dc(d.steps[1].check).wrongs[0].text = dc(d.steps[1].check).right))).toMatchObject({ ok: false });
    expect(bad((d) => (dc(d.steps[1].check).wrongs = dc(d.steps[1].check).wrongs.slice(0, 1)))).toMatchObject({ ok: false });
  });

  it("allows no concept only when the question's chapter has none", () => {
    const d = structuredClone(draft());
    dc(d.steps[1].check).concept = null;
    expect(buildStepSet(d, CTX)).toMatchObject({ ok: false });
    expect(buildStepSet(d, { ...CTX, concepts: new Map() }).ok).toBe(true);
  });

  it("refuses a step that is too long", () => {
    const d = structuredClone(draft());
    d.steps[2].text = "x".repeat(901);
    expect(buildStepSet(d, CTX)).toMatchObject({ ok: false });
  });
});

// JEE Mains (owner 2026-12-27): the first numeric questions with steps. No option to name, so the value stands in for it.
describe("buildStepSet on a numeric question", () => {
  const NUM_CTX = { ...CTX, correctLabel: null, correctOptionText: null, numericAnswer: 9, numericAnswerMax: null };
  const numDraft = (last: string, right = "\\(9\\ \\text{m}^2/\\text{s}^2\\)") => {
    const d = structuredClone(draft());
    d.steps[3].text = last;
    (d.steps[1].check as CheckDraft).right = right;
    return d;
  };

  it("keeps a set whose last step states the answer", () => {
    expect(buildStepSet(numDraft("So the kinetic energy is \\(9\\) J.", "\\(4\\)"), { ...NUM_CTX, random: first }).ok).toBe(true);
    expect(buildStepSet(numDraft("Answer: \\(K = 9.0\\) J", "\\(4\\)"), { ...NUM_CTX, random: first }).ok).toBe(true);
  });

  it("refuses a set whose last step does not state the answer", () => {
    const r = buildStepSet(numDraft("So the kinetic energy follows.", "\\(4\\)"), { ...NUM_CTX, random: first });
    expect(r).toEqual({ ok: false, error: "the last step does not give the answer 9" });
  });

  it("accepts any value inside a keyed range", () => {
    const ctx = { ...NUM_CTX, numericAnswer: 8.9, numericAnswerMax: 9.1, random: first };
    expect(buildStepSet(numDraft("So \\(K \\approx 9\\) J.", "\\(4\\)"), ctx).ok).toBe(true);
    expect(buildStepSet(numDraft("So \\(K = 9.5\\) J.", "\\(4\\)"), ctx).ok).toBe(false);
  });

  it("refuses a check whose answer is the question's own value", () => {
    const r = buildStepSet(numDraft("So the kinetic energy is \\(9\\) J."), { ...NUM_CTX, random: first });
    expect(r).toEqual({ ok: false, error: "step 2's check only asks the question's answer" });
    const eq = buildStepSet(numDraft("So the kinetic energy is \\(9\\) J.", "\\(K = 9\\ \\text{J}\\)"), { ...NUM_CTX, random: first });
    expect(eq.ok).toBe(false);
  });

  it("does not read a formula's own numbers as the answer", () => {
    const r = buildStepSet(numDraft("So the kinetic energy is \\(9\\) J.", "\\(x^2 - 9x + 4 = 0\\)"), { ...NUM_CTX, random: first });
    expect(r.ok).toBe(true);
  });

  it("does not read an identity's '= 0' as the answer 0", () => {
    const ctx = { ...NUM_CTX, numericAnswer: 0, random: first };
    const last = "So the sum is 0.";
    expect(buildStepSet(numDraft(last, "\\(A^2 - (\\operatorname{tr}A)A + (\\det A)I = 0\\)"), ctx).ok).toBe(true);
    expect(buildStepSet(numDraft(last, "\\(|A| = 0\\)"), ctx).ok).toBe(false);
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
  const set = resolveStepSet(out.set, new Map(), "q1");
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
    expect(stepsEligible(null, "Physics")).toBe(false);
  });

  it("covers all four MHT-CET subjects, under the bank's own subject names", () => {
    // MHT-CET names its maths subject "Maths", not "Mathematics" (owner 2026-12-25: all of CET).
    for (const s of ["Physics", "Chemistry", "Maths", "Biology"]) expect(stepsEligible("MHT-CET", s)).toBe(true);
    expect(stepsEligible("MHT-CET", "Mathematics")).toBe(false);
  });

  it("covers NDA Mathematics, Physics, Chemistry and Biology, not its GAT recall subjects", () => {
    // Owner 2026-12-25: NDA joins the CET run. NDA's bank says "Mathematics".
    for (const s of ["Mathematics", "Physics", "Chemistry", "Biology"]) expect(stepsEligible("NDA", s)).toBe(true);
    for (const s of ["Maths", "English", "History"]) expect(stepsEligible("NDA", s)).toBe(false);
  });

  it("covers JEE Mains Maths, Physics and Chemistry, under the bank's own subject names", () => {
    // Owner 2026-12-27: JEE Mains joins. Its bank says "Maths", like MHT-CET.
    for (const s of ["Maths", "Physics", "Chemistry"]) expect(stepsEligible("JEE Mains", s)).toBe(true);
    expect(stepsEligible("JEE Mains", "Mathematics")).toBe(false);
  });

  it("tells V every exam that has steps, so the fact cannot fall behind the list", () => {
    for (const exam of Object.keys(STEP_BY_STEP_SUBJECTS)) expect(STEPS_V_FACT).toContain(exam);
  });
});

// Shared checks (owner 2026-12-23): a chapter's concept checks are drafted once, in a bank, and steps use them.
const BANK_ID = "0b3f5c1e-1a2b-4c3d-8e4f-123456789abc";
const BANK: SharedCheck = {
  id: BANK_ID,
  kind: "formula",
  concept: "work-energy/kinetic-energy",
  conceptName: "Kinetic energy",
  question: "Which expression gives the kinetic energy of a mass \\(m\\) moving at speed \\(v\\)?",
  options: [
    { text: "\\(mv^2\\)", why: "The half is missing." },
    { text: "\\(\\tfrac{1}{2}mv^2\\)", why: null },
    { text: "\\(\\tfrac{1}{2}mv\\)", why: "The speed is squared." },
  ],
  right: 1,
};
const BANK_CTX = { ...CTX, bank: new Map([[BANK_ID, BANK]]) };

function shared(): StepDraft {
  const d = structuredClone(draft());
  d.steps[0].check = { use: BANK_ID };
  return d;
}

describe("buildStepSet with shared checks", () => {
  it("stores a used bank check as a reference and counts it", () => {
    const out = buildStepSet(shared(), BANK_CTX);
    if (!out.ok) throw new Error(out.error);
    expect(out.set.steps[0].check).toEqual({ use: BANK_ID });
    expect(out.checks).toBe(2);
    expect(sharedIdsOf(out.set)).toEqual([BANK_ID]);
  });
  it("refuses a reference outside the chapter's bank", () => {
    const d = shared();
    d.steps[0].check = { use: "11111111-1111-4111-8111-111111111111" };
    expect(buildStepSet(d, BANK_CTX)).toMatchObject({ ok: false, error: expect.stringMatching(/bank/) });
    expect(buildStepSet(shared(), CTX)).toMatchObject({ ok: false });
  });
  it("refuses a bank check whose answer is already on screen in this question", () => {
    const d = shared();
    const out = buildStepSet(d, { ...BANK_CTX, stem: "Using \\(K = \\tfrac{1}{2}mv^2\\), find the kinetic energy." });
    expect(out).toMatchObject({ ok: false, error: expect.stringMatching(/on screen/) });
  });
  it("refuses a bank check that is the question's own answer", () => {
    const out = buildStepSet(shared(), { ...BANK_CTX, correctOptionText: "\\(\\tfrac{1}{2}mv^2\\)" });
    expect(out).toMatchObject({ ok: false, error: expect.stringMatching(/question's answer/) });
  });
});

describe("buildBankCheck", () => {
  const concepts = CTX.concepts;
  const raw = {
    kind: "formula",
    concept: "work-energy/kinetic-energy",
    question: BANK.question,
    right: "\\(\\tfrac{1}{2}mv^2\\)",
    wrongs: [
      { text: "\\(mv^2\\)", why: "the half is missing." },
      { text: "\\(\\tfrac{1}{2}mv\\)", why: "The speed is squared." },
    ],
  };
  it("builds a shared check with its concept's name", () => {
    const out = buildBankCheck(BANK_ID, raw, concepts, first);
    if (!out.ok) throw new Error(out.error);
    expect(out.check).toMatchObject({ id: BANK_ID, kind: "formula", conceptName: "Kinetic energy" });
    expect(out.check.options[out.check.right].text).toBe(raw.right);
    expect(out.check.options.map((o) => o.why)).toContain("The half is missing.");
  });
  it("refuses a calculation, a missing or unknown concept, and bad options", () => {
    expect(buildBankCheck(BANK_ID, { ...raw, kind: "calculation" }, concepts)).toMatchObject({ ok: false });
    expect(buildBankCheck(BANK_ID, { ...raw, concept: null }, concepts)).toMatchObject({ ok: false });
    expect(buildBankCheck(BANK_ID, { ...raw, concept: "x/y" }, concepts)).toMatchObject({ ok: false });
    expect(buildBankCheck(BANK_ID, { ...raw, wrongs: raw.wrongs.slice(0, 1) }, concepts)).toMatchObject({ ok: false });
    expect(buildBankCheck("not-a-uuid", raw, concepts)).toMatchObject({ ok: false });
  });
});

describe("resolveStepSet", () => {
  const out = buildStepSet(shared(), BANK_CTX);
  if (!out.ok) throw new Error(out.error);
  const bank = new Map([[BANK_ID, BANK]]);
  it("fills a reference in from the bank, with its id, and leaves inline checks as they are", () => {
    const set = resolveStepSet(out.set, bank, "q1");
    const c = set.steps[0].check!;
    expect(c.checkId).toBe(BANK_ID);
    expect(c.question).toBe(BANK.question);
    expect(c.options[c.right].text).toBe("\\(\\tfrac{1}{2}mv^2\\)");
    expect(set.steps[1].check).toEqual(out.set.steps[1].check);
  });
  it("shuffles a shared check's answers per question, the same way every time", () => {
    const a = resolveStepSet(out.set, bank, "q1").steps[0].check!;
    expect(resolveStepSet(out.set, bank, "q1").steps[0].check).toEqual(a);
    const orders = new Set(["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8"].map((q) => resolveStepSet(out.set, bank, q).steps[0].check!.right));
    expect(orders.size).toBeGreaterThan(1);
  });
  it("turns a reference the bank no longer has into a plain step", () => {
    const set = resolveStepSet(out.set, new Map(), "q1");
    expect(set.steps[0]).toEqual({ text: out.set.steps[0].text, check: null });
  });
  it("reads a reference back from storage", () => {
    expect(parseStoredSteps(JSON.parse(JSON.stringify(out.set)))).toEqual(out.set);
    expect(parseStoredSteps({ steps: [{ text: "a", check: { use: "x" } }, { text: "b" }, { text: "c" }] })).toBeNull();
  });
});
