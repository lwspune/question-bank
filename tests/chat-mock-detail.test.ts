/**
 * V's mock_detail tool (V_SPEC.md step 3, 2026-12-26): one of the student's own
 * submitted mocks in detail, from the same findings the result page shows
 * (buildScorePlan + buildMockReport), so V and that page never disagree.
 */
import { describe, it, expect } from "vitest";
import {
  gradedAttempts,
  pickAttempt,
  mockDetailText,
  mockDetailTool,
  mockDetailDeps,
  type MockDetailDeps,
  type MockFindings,
} from "@/lib/chat/mockDetail";
import type { SupabaseClient } from "@supabase/supabase-js";
import { loadVContext } from "@/lib/chat/context";
import type { PerfAttempt } from "@/lib/performance/types";
import type { ScorePlan } from "@/lib/mocks/scorePlan";
import type { MockReport } from "@/lib/email/mockReport";
import type { StudentPerformancePayload } from "@/lib/performance/types";

function attempt(over: Partial<PerfAttempt>): PerfAttempt {
  return {
    attemptId: "a1",
    mockSlug: "nda-2025-ii-maths",
    mockTitle: "NDA 2025 (II) · Paper I · Mathematics",
    examName: "NDA",
    paperCode: "maths",
    pyqYear: 2025,
    source: "pyq",
    scope: "full",
    sections: [],
    totalQuestions: 120,
    totalMarks: 300,
    durationSecs: 9000,
    status: "submitted",
    startedAt: "2026-12-20T04:00:00Z",
    submittedAt: "2026-12-20T06:30:00Z",
    score: 120,
    maxScore: 300,
    ...over,
  };
}

const maths = attempt({});
const gat = attempt({
  attemptId: "a2",
  mockSlug: "nda-2024-i-gat",
  mockTitle: "NDA 2024 (I) · Paper II · General Ability Test",
  paperCode: "gat",
  pyqYear: 2024,
  submittedAt: "2026-12-22T06:30:00Z",
  startedAt: "2026-12-22T04:00:00Z",
  score: 260,
  maxScore: 600,
});
const cds = attempt({
  attemptId: "a3",
  mockSlug: "cds-2025-i-maths",
  mockTitle: "CDS 2025 (I) · Elementary Mathematics",
  examName: "CDS",
  paperCode: "maths",
  submittedAt: "2026-12-18T06:30:00Z",
  startedAt: "2026-12-18T04:00:00Z",
  score: 40,
  maxScore: 100,
});
const running = attempt({ attemptId: "a4", status: "in_progress", submittedAt: null, score: null, maxScore: null, startedAt: "2026-12-25T04:00:00Z" });

const plan: ScorePlan = {
  attemptId: "a1",
  examName: "NDA",
  score: 120,
  maxScore: 300,
  headlineGain: 35,
  wentWell: { section: "Mathematics", right: 40, answered: 60, mins: 110 },
  easy: { count: 9, valueEach: 2.5, gain: 22.5, bySection: [{ section: "Mathematics", count: 9 }] },
  time: { section: "Mathematics", mins: 40, totalMins: 150, secsPerQ: 160, paperSecsPerQ: 75, slowWrong: 6, slowWrongMins: 18, capSecs: 120 },
  topics: [
    { subject: "Mathematics", chapter: "Vectors", right: 2, asked: 7, marksLost: 14.2, qPerPaper: 6 },
    { subject: "Mathematics", chapter: "Probability", right: 3, asked: 8, marksLost: 12, qPerPaper: 7 },
    { subject: "Mathematics", chapter: "Matrices", right: 4, asked: 6, marksLost: 5, qPerPaper: 5 },
    { subject: "Mathematics", chapter: "Limits", right: 5, asked: 6, marksLost: 2, qPerPaper: 4 },
  ],
  strategy: { kind: "fewer_guesses", breakEvenOneIn: 4, accuracyPct: 22, fastTotal: 20, fastRight: 3, fastNet: -6, seenBlank: 5, perAnswer: -0.3, marksAtStake: 8 },
  progress: { kind: "same_exam", previous: 105, delta: 15, sections: [] },
  sections: [{ section: "Mathematics", questions: 120, right: 60, wrong: 40, blank: 20, mins: 150 }],
  wrong: 40,
};

const report: MockReport = {
  attemptId: "a1",
  mockSlug: "nda-2025-ii-maths",
  mockTitle: "NDA 2025 (II) · Paper I · Mathematics",
  examName: "NDA",
  score: 120,
  maxScore: 300,
  pct: 40,
  correct: 60,
  wrong: 40,
  seenBlank: 12,
  easyWrong: [
    { questionId: "q12", position: 12, chapter: "Vectors", subtopic: "Dot Product", secs: 95, peerPct: 80 },
    { questionId: "q30", position: 30, chapter: "Probability", subtopic: "", secs: 40, peerPct: null },
    { questionId: "q31", position: 31, chapter: "Limits", subtopic: "", secs: 20, peerPct: 60 },
    { questionId: "q40", position: 40, chapter: "Limits", subtopic: "", secs: 20, peerPct: 60 },
  ],
  easyLeft: [{ questionId: "q50", position: 50, chapter: "Matrices", subtopic: "Inverse", secs: 70, peerPct: 72 }],
  pacing: { neverReached: 8, marksLeft: 20 },
  subtopics: [],
  hasFindings: true,
};

const findings: MockFindings = { plan, report };
const NOW = new Date("2026-12-26T10:00:00Z");

describe("which mock", () => {
  it("keeps graded attempts only, newest first", () => {
    expect(gradedAttempts([maths, running, cds, gat]).map((a) => a.attemptId)).toEqual(["a2", "a1", "a3"]);
  });

  it("is the latest when the student names none", () => {
    expect(pickAttempt([maths, gat, cds], "").attempt?.attemptId).toBe("a2");
    expect(pickAttempt([maths, gat, cds], "my last mock").attempt?.attemptId).toBe("a2");
  });

  it("is the newest that matches the words they used", () => {
    expect(pickAttempt([maths, gat, cds], "nda maths").attempt?.attemptId).toBe("a1");
    expect(pickAttempt([maths, gat, cds], "math mock").attempt?.attemptId).toBe("a1");
    expect(pickAttempt([maths, gat, cds], "CDS").attempt?.attemptId).toBe("a3");
    expect(pickAttempt([maths, gat, cds], "2024 gat paper").attempt?.attemptId).toBe("a2");
    expect(pickAttempt([maths, gat, cds], "general ability").attempt?.attemptId).toBe("a2");
  });

  it("is the one before the latest for 'previous'", () => {
    expect(pickAttempt([maths, gat, cds], "my previous mock").attempt?.attemptId).toBe("a1");
  });

  it("is none when nothing matches, so V can ask", () => {
    expect(pickAttempt([maths, gat, cds], "neet biology").attempt).toBeNull();
  });
});

describe("what V is told", () => {
  const text = mockDetailText(maths, findings, NOW);

  it("names the mock, the day and the score", () => {
    expect(text).toContain("NDA 2025 (II) · Paper I · Mathematics");
    expect(text).toContain("20 Dec");
    expect(text).toContain("120 of 300 (40%)");
  });

  it("carries the result page's findings, not new ones", () => {
    expect(text).toContain("+15 marks on their previous NDA paper");
    expect(text).toContain("Mathematics: 120 questions, 60 right, 40 wrong, 20 blank, 150 min");
    expect(text).toContain("Went well: Mathematics, 40 of 60 right");
    expect(text).toContain("about 35 marks");
    expect(text).toContain("Easy questions missed: 9, about 22.5 marks");
    expect(text).toMatch(/Q12 \(Vectors · Dot Product; 80% of students got it right; 95 s\)/);
    expect(text).toContain("Left blank: Q50");
    expect(text).toContain("40 of 150 min on Mathematics");
    expect(text).toContain("Vectors (2 of 7 right, 14.2 marks lost)");
    expect(text).toContain("Never reached: 8 questions (20 marks)");
    expect(text).toContain("right 3 of 20 quick answers");
    expect(text).toContain("Answers below that cost 8 marks");
    // The card's one rule: the time cap wins over the guessing rule, as on the result page.
    expect(text).toContain("if a Mathematics question passes 120 seconds, mark it and move on");
  });

  it("gives the guessing rule when time was not the problem", () => {
    const noTime = mockDetailText(maths, { plan: { ...plan, time: null }, report }, NOW);
    expect(noTime).toContain("leave a question blank unless you can rule out options");
  });

  it("keeps lists short: three chapters, three easy misses", () => {
    expect(text).not.toContain("Limits (5 of 6");
    expect(text).not.toContain("Q40");
  });

  it("links the full result and the Fix list", () => {
    expect(text).toContain("/mock/attempt/a1/result");
    expect(text).toContain("/drill");
  });

  it("still gives the score when the breakdown could not be read", () => {
    const bare = mockDetailText(maths, { plan: null, report: null }, NOW);
    expect(bare).toContain("120 of 300 (40%)");
    expect(bare).toMatch(/breakdown is unavailable/i);
    expect(bare).toContain("/mock/attempt/a1/result");
  });
});

function payloadOf(attempts: PerfAttempt[]): StudentPerformancePayload {
  return { attempts, facts: [] } as unknown as StudentPerformancePayload;
}

describe("the tool", () => {
  const run = async (deps: Parameters<typeof mockDetailTool>[0], which = "") => mockDetailTool(deps).run({ which });

  it("is named and takes the mock's words", () => {
    const t = mockDetailTool({ state: "signedOut" });
    expect(t.name).toBe("mock_detail");
    expect(Object.keys((t.input_schema as { properties: object }).properties)).toEqual(["which"]);
  });

  it("reads nothing signed out", async () => {
    expect(await run({ state: "signedOut" })).toMatch(/sign in/i);
  });

  it("reads nothing when the student's half has it off, and points to my_progress", async () => {
    let read = false;
    const out = await run({ state: "off", loadPayload: async () => ((read = true), payloadOf([maths])), loadFindings: async () => findings });
    expect(read).toBe(false);
    expect(out).toContain("my_progress");
  });

  it("suggests a first mock when they have none", async () => {
    const out = await run({ state: "on", loadPayload: async () => payloadOf([running]), loadFindings: async () => findings });
    expect(out).toMatch(/not submitted a mock/i);
    expect(out).toContain("/mock");
  });

  it("lists their recent mocks when the words match none", async () => {
    const out = await run({ state: "on", loadPayload: async () => payloadOf([maths, gat]), loadFindings: async () => findings }, "neet");
    expect(out).toContain("NDA 2024 (I) · Paper II · General Ability Test");
    expect(out).toMatch(/ask which/i);
  });

  it("gives the picked mock's detail and lets V link its result", async () => {
    const paths: string[] = [];
    let asked = "";
    const out = await run(
      {
        state: "on",
        loadPayload: async () => payloadOf([maths, gat]),
        loadFindings: async (_p, a) => ((asked = a.attemptId), findings),
        onPaths: (p) => paths.push(...p),
      },
      "maths"
    );
    expect(asked).toBe("a1");
    expect(out).toContain("120 of 300");
    expect(paths).toEqual(["/mock/attempt/a1/result", "/drill"]);
  });

  // Replay 2026-12-26: asked about "my maths mock", V called with no words, got the newer GAT paper and
  // told the student they had no maths mock. The other mocks ride along, so V can call again for the right one.
  it("names their other recent mocks beside the one it read, so V can switch", async () => {
    const out = await run({ state: "on", loadPayload: async () => payloadOf([maths, gat, cds]), loadFindings: async () => findings });
    expect(out).toContain("Mock: NDA 2024 (I) · Paper II · General Ability Test");
    expect(out).toMatch(/other recent mocks: NDA 2025 \(II\) · Paper I · Mathematics \([^)]+\); CDS 2025 \(I\) · Elementary Mathematics/i);
    expect(out).toMatch(/call again with words naming it/i);
  });

  it("names no other mocks when they have one", async () => {
    const out = await run({ state: "on", loadPayload: async () => payloadOf([maths]), loadFindings: async () => findings });
    expect(out).not.toMatch(/other recent mocks/i);
  });

  it("keeps the score when the findings read fails", async () => {
    const out = await run({ state: "on", loadPayload: async () => payloadOf([maths]), loadFindings: async () => Promise.reject(new Error("x")) });
    expect(out).toContain("120 of 300");
  });

  it("says so when their results cannot be read", async () => {
    const out = await run({ state: "on", loadPayload: async () => Promise.reject(new Error("x")), loadFindings: async () => findings });
    expect(out).toMatch(/unavailable/i);
  });
});

describe("who gets it (the student_brief switch)", () => {
  const loaders = { loadPayload: async () => null, loadFindings: async () => findings };
  // Fourth-to-last character: "1" is odd (the brief half), "2" even.
  const odd = "00000000-0000-0000-0000-000000001000";
  const even = "00000000-0000-0000-0000-000000002000";

  it("is not offered while the switch is off", () => {
    expect(mockDetailDeps("off", odd, loaders)).toBeNull();
    expect(mockDetailDeps("off", null, loaders)).toBeNull();
  });

  it("is offered to everyone once on or split, working for the brief half only", () => {
    expect(mockDetailDeps("on", even, loaders)?.state).toBe("on");
    expect(mockDetailDeps("split", odd, loaders)?.state).toBe("on");
    expect(mockDetailDeps("split", even, loaders)?.state).toBe("off");
    expect(mockDetailDeps("split", null, loaders)?.state).toBe("signedOut");
  });
});

function emptyClient(): SupabaseClient {
  const result = Promise.resolve({ data: null, error: null });
  const chain: object = new Proxy(() => {}, {
    get: (_t, prop) => (prop === "then" ? result.then.bind(result) : () => chain),
    apply: () => chain,
  });
  return { from: () => chain, rpc: () => result } as unknown as SupabaseClient;
}

describe("one cache for every student", () => {
  const toolList = async (mockDetail: MockDetailDeps | null) => {
    const ctx = await loadVContext(emptyClient(), {
      loadChapters: async () => [],
      loadExamCatalog: (async () => null) as never,
      loadPyqYearRows: async () => [],
      loadPapers: async () => [],
      loadCalendar: async () => [],
      country: "IN",
      mockDetail,
    });
    return JSON.stringify(ctx.tools.map(({ name, description, input_schema }) => ({ name, description, input_schema })));
  };

  it("gives the same cached tool list to a student in either half and to a signed-out visitor", async () => {
    const loaders = { loadPayload: async () => null, loadFindings: async () => findings };
    const on = await toolList({ state: "on", ...loaders });
    expect(on).toContain("mock_detail");
    expect(await toolList({ state: "off", ...loaders })).toBe(on);
    expect(await toolList({ state: "signedOut" })).toBe(on);
  });

  it("leaves the tool out while the switch is off", async () => {
    expect(await toolList(null)).not.toContain("mock_detail");
  });
});
