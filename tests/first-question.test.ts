import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  FIRST_QUESTION_COPY,
  firstQuestionArm,
  firstQuestionEligible,
  isFirstDay,
  parseFirstQuestionRequest,
  pickFirstMcq,
} from "@/lib/firstQuestion/rules";
import { pdfLinkArm } from "@/lib/export/onlineLink";
import { pyqsTabArm } from "@/lib/pyqs/tabSplit";
import type { QuestionRow } from "@/lib/questions/query";

/**
 * One question on day one (owner, 2026-12-09): half of new accounts get one
 * real question right after their first download, and right after the welcome
 * screen's exam step. Experiment "first-question".
 */

const UID = (c: string) => `aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeee${c}00`;

describe("firstQuestionArm", () => {
  it("is decided by the third-to-last character: odd gets the card", () => {
    expect(firstQuestionArm(UID("1"))).toBe("card");
    expect(firstQuestionArm(UID("b"))).toBe("card");
    expect(firstQuestionArm(UID("2"))).toBe("none");
    expect(firstQuestionArm(UID("e"))).toBe("none");
    expect(firstQuestionArm("")).toBe("none");
  });

  it("does not line up with the two running splits", () => {
    const hex = "0123456789abcdef";
    const combos = new Set<string>();
    for (const a of hex) for (const b of hex) for (const c of hex) {
      const id = `aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeee${a}${b}${c}`;
      combos.add(`${firstQuestionArm(id)}/${pdfLinkArm(id)}/${pyqsTabArm(id)}`);
    }
    expect(combos.size).toBe(8);
  });
});

describe("isFirstDay", () => {
  const now = Date.parse("2026-12-10T12:00:00Z");
  it("is the 24 hours after the account was made", () => {
    expect(isFirstDay("2026-12-10T11:00:00Z", now)).toBe(true);
    expect(isFirstDay("2026-12-09T12:00:01Z", now)).toBe(true);
    expect(isFirstDay("2026-12-09T11:59:59Z", now)).toBe(false);
  });
  it("is false without a readable date", () => {
    expect(isFirstDay(null, now)).toBe(false);
    expect(isFirstDay("not a date", now)).toBe(false);
  });
});

describe("firstQuestionEligible", () => {
  const now = Date.parse("2026-12-10T12:00:00Z");
  const base = { userId: UID("1"), createdAt: "2026-12-10T10:00:00Z", isStaff: false, now };
  it("a new student in the card half", () => {
    expect(firstQuestionEligible(base)).toBe(true);
  });
  it("never staff, the other half, or an account past its first day", () => {
    expect(firstQuestionEligible({ ...base, isStaff: true })).toBe(false);
    expect(firstQuestionEligible({ ...base, userId: UID("2") })).toBe(false);
    expect(firstQuestionEligible({ ...base, createdAt: "2026-12-08T10:00:00Z" })).toBe(false);
  });
  it("reads the clock itself when no time is given (a page must not call Date.now while rendering)", () => {
    const { now: _now, ...noClock } = base;
    expect(firstQuestionEligible({ ...noClock, createdAt: new Date().toISOString() })).toBe(true);
    expect(firstQuestionEligible({ ...noClock, createdAt: "2020-01-01T00:00:00Z" })).toBe(false);
  });
});

describe("parseFirstQuestionRequest", () => {
  it("reads each place", () => {
    expect(parseFirstQuestionRequest({ place: "welcome", exam: "nda" })).toEqual({ place: "welcome", exam: "nda" });
    expect(parseFirstQuestionRequest({ place: "download", mockSlug: "nda-2024-1" })).toEqual({
      place: "download",
      mockSlug: "nda-2024-1",
    });
    expect(parseFirstQuestionRequest({ place: "download", board: { exam: "cbse-12", slug: "2025-55-1" } })).toEqual({
      place: "download",
      board: { exam: "cbse-12", slug: "2025-55-1" },
    });
    const id = "11111111-1111-4111-8111-111111111111";
    expect(parseFirstQuestionRequest({ place: "download", questionIds: [id, "x"] })).toEqual({
      place: "download",
      questionIds: [id],
    });
    expect(parseFirstQuestionRequest({ place: "download", filters: { examId: id } })).toMatchObject({
      place: "download",
      filters: { examId: id },
    });
  });

  it("refuses anything else", () => {
    expect(parseFirstQuestionRequest(null)).toBeNull();
    expect(parseFirstQuestionRequest({ place: "welcome" })).toBeNull();
    expect(parseFirstQuestionRequest({ place: "welcome", exam: "../x" })).toBeNull();
    expect(parseFirstQuestionRequest({ place: "download" })).toBeNull();
    expect(parseFirstQuestionRequest({ place: "download", mockSlug: "a b" })).toBeNull();
    expect(parseFirstQuestionRequest({ place: "download", questionIds: ["x"] })).toBeNull();
    expect(parseFirstQuestionRequest({ place: "elsewhere", exam: "nda" })).toBeNull();
  });
});

describe("pickFirstMcq", () => {
  const opt = (label: QuestionRow["options"][number]["label"], isCorrect: boolean) => ({ label, text: label, isCorrect, imageUrl: null });
  const row = (id: string, over: Partial<QuestionRow> = {}) =>
    ({
      id,
      questionFormat: "mcq",
      cancelledNote: null,
      options: [opt("A", false), opt("B", true), opt("C", false), opt("D", false)],
      ...over,
    }) as unknown as QuestionRow;

  it("takes the first MCQ with exactly one keyed option, in the order given", () => {
    const rows = [
      row("w", { questionFormat: "subjective", options: [] }),
      row("c", { cancelledNote: "Dropped" }),
      row("k", { options: [opt("A", true), opt("B", true)] }),
      row("n", { questionFormat: "numeric", options: [] }),
      row("ok"),
      row("later"),
    ];
    expect(pickFirstMcq(rows)?.id).toBe("ok");
  });

  it("is null when none fits", () => {
    expect(pickFirstMcq([])).toBeNull();
    expect(pickFirstMcq([row("w", { questionFormat: "subjective", options: [] })])).toBeNull();
  });

  it("treats a missing format as MCQ", () => {
    expect(pickFirstMcq([row("a", { questionFormat: undefined })])?.id).toBe("a");
  });
});

describe("copy", () => {
  it("has no dashes", () => {
    expect(JSON.stringify(FIRST_QUESTION_COPY)).not.toMatch(/—|–| -- /);
  });
});

describe("where the card is mounted", () => {
  const src = (f: string) => readFileSync(f, "utf8");

  it("the route decides eligibility on the server and records the card once per place", () => {
    const route = src("src/app/api/first-question/route.ts");
    expect(route).toMatch(/firstQuestionEligible\(/);
    expect(route).toMatch(/logActivityOnce\(/);
    expect(route).toMatch(/first_question:/);
  });

  it("after a download, in both download boxes, only once a file is saved", () => {
    for (const f of ["src/app/mock/_components/PaperDownload.tsx", "src/app/browse/DownloadDialog.tsx"]) {
      const s = src(f);
      expect(s, f).toMatch(/<FirstQuestionCard/);
      expect(s, f).toMatch(/downloaded\s*&&[\s\S]{0,200}<FirstQuestionCard/);
    }
  });

  it("on the welcome screen, after the exam step", () => {
    const s = src("src/app/welcome/ExamOnboarding.tsx");
    expect(s).toMatch(/<FirstQuestionCard/);
    expect(s).toMatch(/place: "welcome"/);
  });

  it("answers as a bank card, so limits, fix points and milestones treat it as the bank", () => {
    const s = src("src/components/firstQuestion/FirstQuestionCard.tsx");
    expect(s).toMatch(/<QuestionCard/);
    expect(s).not.toMatch(/surface=/);
  });
});
