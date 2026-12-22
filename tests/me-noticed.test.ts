/**
 * "What V noticed about you" (owner 2026-12-22): the pure core that turns a
 * student's kept slips and fixed mistakes into the card's lines.
 * lib/me/noticed.ts. The reads are proven in me-noticed.integration.test.ts.
 */
import { describe, it, expect } from "vitest";
import {
  NOTICED_FIXED_DAYS,
  NOTICED_MAX_LINES,
  NOTICED_MIN_FIXES,
  NOTICED_V_FACT,
  buildNoticed,
  noticedDay,
  recentFixes,
  type NoticedFix,
  type NoticedSlipRow,
} from "@/lib/me/noticed";
import type { DrillEvent } from "@/lib/drill/select";

const NOW = new Date("2026-12-22T12:00:00Z");
const DAY = 24 * 60 * 60 * 1000;
const ago = (days: number) => new Date(NOW.getTime() - days * DAY).toISOString();

function slip(over: Partial<NoticedSlipRow> = {}): NoticedSlipRow {
  return {
    subtopicId: "st-cone",
    subtopic: "Conical Pendulum",
    chapterId: "ch-circ",
    chapter: "Circular Motion",
    subject: "Physics",
    exam: "NDA",
    questionId: "q-cone",
    questionText: "A bob moves in a horizontal circle. Find \\(v^2\\).",
    slip: "you used L for the radius, it is L sin θ",
    working: "T sin θ = mv²/L",
    savedAt: ago(2),
    fixedAt: null,
    ...over,
  };
}

function fix(questionId: string, daysAgo: number, over: Partial<NoticedFix> = {}): NoticedFix {
  return {
    questionId,
    at: ago(daysAgo),
    chapterId: "ch-laws",
    chapter: "Laws of Motion",
    subtopic: "Friction",
    subject: "Physics",
    exam: "NDA",
    ...over,
  };
}

describe("recentFixes: questions answered right since their last miss, fixed in the window", () => {
  const ev = (questionId: string, correct: boolean, daysAgo: number): DrillEvent => ({ questionId, correct, at: ago(daysAgo) });

  it("dates a fix at the first right answer after the last miss", () => {
    const out = recentFixes([ev("a", false, 10), ev("a", true, 6), ev("a", true, 1)], NOW);
    expect(out).toEqual([{ questionId: "a", at: ago(6) }]);
  });

  it("leaves out a question missed again since its fix, and one never fixed", () => {
    const out = recentFixes([ev("a", false, 10), ev("a", true, 6), ev("a", false, 2), ev("b", false, 3)], NOW);
    expect(out).toEqual([]);
  });

  it("leaves out a fix older than 14 days, keeps one inside, in any input order", () => {
    const out = recentFixes([ev("old", true, 20), ev("old", false, 30), ev("new", true, 13), ev("new", false, 15)], NOW);
    expect(out).toEqual([{ questionId: "new", at: ago(13) }]);
  });

  it("a right answer with no miss before it is not a fix", () => {
    expect(recentFixes([ev("a", true, 1)], NOW)).toEqual([]);
  });
});

describe("buildNoticed: slip lines", () => {
  it("shows a live slip with its proof and a practise link for its topic", () => {
    const [line] = buildNoticed({ slips: [slip()], fixes: [], now: NOW, focusExam: null });
    expect(line).toMatchObject({
      kind: "slip",
      subtopic: "Conical Pendulum",
      slip: "you used L for the radius, it is L sin θ",
      working: "T sin θ = mv²/L",
      questionId: "q-cone",
    });
    expect(line.kind === "slip" && line.practiseHref).toBe(
      "/go/practice?exam=NDA&subject=Physics&chapter=Circular+Motion&subtopic=Conical+Pendulum"
    );
  });

  it("drops a live slip older than 30 days, as V's reminder does", () => {
    expect(buildNoticed({ slips: [slip({ savedAt: ago(31) })], fixes: [], now: NOW, focusExam: null })).toEqual([]);
  });

  it("turns a fixed slip into a Fixed line for 7 days after the fix, then drops it", () => {
    const fresh = buildNoticed({ slips: [slip({ savedAt: ago(9), fixedAt: ago(NOTICED_FIXED_DAYS - 1) })], fixes: [], now: NOW, focusExam: null });
    expect(fresh).toHaveLength(1);
    expect(fresh[0]).toMatchObject({ kind: "fixed", subtopic: "Conical Pendulum", fixedAt: ago(NOTICED_FIXED_DAYS - 1) });
    const stale = buildNoticed({ slips: [slip({ savedAt: ago(20), fixedAt: ago(NOTICED_FIXED_DAYS + 1) })], fixes: [], now: NOW, focusExam: null });
    expect(stale).toEqual([]);
  });

  it("a slip with no practise place (no chapter) still shows, with no link", () => {
    const [line] = buildNoticed({ slips: [slip({ chapter: null, chapterId: null })], fixes: [], now: NOW, focusExam: null });
    expect(line.kind === "slip" && line.practiseHref).toBeNull();
  });
});

describe("buildNoticed: Getting better lines", () => {
  it(`needs ${NOTICED_MIN_FIXES}+ fixed questions in one chapter`, () => {
    expect(buildNoticed({ slips: [], fixes: [fix("a", 3)], now: NOW, focusExam: null })).toEqual([]);
    const [line] = buildNoticed({ slips: [], fixes: [fix("a", 3), fix("b", 7, { subtopic: "Newton's Second Law" })], now: NOW, focusExam: null });
    expect(line).toMatchObject({ kind: "better", chapter: "Laws of Motion", count: 2, since: ago(7) });
    // The proof: newest fix first.
    expect(line.kind === "better" && line.items).toEqual([
      { subtopic: "Friction", at: ago(3) },
      { subtopic: "Newton's Second Law", at: ago(7) },
    ]);
  });

  it("counts a question once, and keeps chapters of the same name in different exams apart", () => {
    const fixes = [fix("a", 3), fix("a", 2), fix("b", 2, { exam: "MHT-CET", chapterId: "ch-laws-cet" })];
    expect(buildNoticed({ slips: [], fixes, now: NOW, focusExam: null })).toEqual([]);
  });
});

describe("buildNoticed: order, cap and exam focus", () => {
  const slips = [
    slip({ subtopicId: "s1", subtopic: "Older slip", questionId: "q1", savedAt: ago(5) }),
    slip({ subtopicId: "s2", subtopic: "Newer slip", questionId: "q2", savedAt: ago(1) }),
    slip({ subtopicId: "s3", subtopic: "Fixed one", questionId: "q3", savedAt: ago(6), fixedAt: ago(1) }),
  ];
  const fixes = [fix("a", 3), fix("b", 4), fix("c", 2, { chapterId: "ch-x", chapter: "Big chapter" }), fix("d", 2, { chapterId: "ch-x", chapter: "Big chapter" }), fix("e", 2, { chapterId: "ch-x", chapter: "Big chapter" })];

  it(`puts Fixed first, then slips newest first, then Getting better most fixes first, at most ${NOTICED_MAX_LINES}`, () => {
    const lines = buildNoticed({ slips, fixes, now: NOW, focusExam: null });
    expect(lines.map((l) => l.kind)).toEqual(["fixed", "slip", "slip"]);
    expect(lines.map((l) => (l.kind === "better" ? l.chapter : l.subtopic))).toEqual(["Fixed one", "Newer slip", "Older slip"]);
    const betterOnly = buildNoticed({ slips: [], fixes, now: NOW, focusExam: null });
    expect(betterOnly.map((l) => l.kind === "better" && l.chapter)).toEqual(["Big chapter", "Laws of Motion"]);
  });

  it("with an exam in focus, shows only that exam's lines (like Weak spots)", () => {
    const mixed = [slip(), slip({ subtopicId: "s9", questionId: "q9", exam: "MHT-CET" }), slip({ subtopicId: "s8", questionId: "q8", exam: null })];
    const lines = buildNoticed({ slips: mixed, fixes: [], now: NOW, focusExam: "MHT-CET" });
    expect(lines.map((l) => l.kind !== "better" && l.questionId)).toEqual(["q9"]);
  });

  it("nothing to say: no lines, so no card", () => {
    expect(buildNoticed({ slips: [], fixes: [], now: NOW, focusExam: null })).toEqual([]);
  });

  it("every line has a stable key, unique on the card", () => {
    const lines = buildNoticed({ slips, fixes, now: NOW, focusExam: null });
    expect(new Set(lines.map((l) => l.key)).size).toBe(lines.length);
  });
});

describe("noticedDay and V's fact", () => {
  it("writes a date as the student's day in India", () => {
    expect(noticedDay("2026-12-15T20:00:00Z")).toBe("16 Dec");
    expect(noticedDay("2026-12-15T10:00:00Z")).toBe("15 Dec");
  });

  it("tells V what the card is, where it is, and that Forget this removes a line", () => {
    expect(NOTICED_V_FACT).toMatch(/What V noticed about you/);
    expect(NOTICED_V_FACT).toMatch(/Home/);
    expect(NOTICED_V_FACT).toMatch(/Forget this/);
    expect(NOTICED_V_FACT).not.toMatch(/\u2014/);
  });
});
