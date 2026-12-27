// Question papers from nda-tracker (CROSS_APP_SYNC.md section 3 there; runbook
// scripts/tracker-qp/README.md). The pure core of `tracker-qp:pull` and `:send`.
import { describe, it, expect } from "vitest";
import {
  parseQueueResponse,
  vaultPaperPath,
  planPull,
  briefMarkdown,
  checkTags,
  compareWithKey,
  TRACKER_PAPER_TYPES,
} from "@/lib/sync/trackerPaper";

const paper = (over: Record<string, unknown> = {}) => ({
  examId: "exam_1700000000000",
  name: "Maths Test 4",
  date: "2026-12-20",
  subject: "Maths",
  marking: { correct: 4, wrong: -1 },
  bankExam: "nda",
  questionCount: 3,
  answerKey: { "1": "A", "2": "C", "3": "B" },
  files: [{ path: "exam_1700000000000/01.pdf", name: "qp.pdf", type: "application/pdf", size: 10, url: "https://x/01" }],
  uploadedBy: "admin@x",
  uploadedAt: "2026-12-27T10:00:00Z",
  ...over,
});

describe("parseQueueResponse", () => {
  it("reads papers and skipped entries", () => {
    const r = parseQueueResponse({ ok: true, papers: [paper()], skipped: [{ examId: "exam_2", reason: "gone" }] });
    expect(r.papers[0].examId).toBe("exam_1700000000000");
    expect(r.papers[0].answerKey["2"]).toBe("C");
    expect(r.skipped).toEqual([{ examId: "exam_2", reason: "gone" }]);
  });

  it("throws on a refusal or a shape it does not know, never reading it as an empty queue", () => {
    expect(() => parseQueueResponse({ ok: false, error: "Unauthorized" })).toThrow(/Unauthorized/);
    expect(() => parseQueueResponse({ ok: true, papers: [{ examId: "x" }] })).toThrow();
    expect(() => parseQueueResponse("<html>")).toThrow();
  });

  it("names an old tracker that has no question-paper queue yet", () => {
    expect(() => parseQueueResponse({ ok: true, families: [] })).toThrow(/not deployed/);
  });
});

describe("vaultPaperPath", () => {
  it("files pages under org and exam, numbered from 01, by type", () => {
    expect(vaultPaperPath("org-1", "exam_1", 0, "application/pdf")).toBe("org-1/exam_1/01.pdf");
    expect(vaultPaperPath("org-1", "exam_1", 9, "image/jpeg")).toBe("org-1/exam_1/10.jpg");
    expect(vaultPaperPath("org-1", "exam_1", 0, TRACKER_PAPER_TYPES.docx)).toBe("org-1/exam_1/01.docx");
  });

  it("refuses an id that could escape its folder, and an unknown type", () => {
    expect(() => vaultPaperPath("org-1", "../x", 0, "application/pdf")).toThrow();
    expect(() => vaultPaperPath("org-1", "exam_1", 0, "text/html")).toThrow();
  });
});

describe("planPull", () => {
  const known = new Set(["nda", "cbse-10"]);

  it("pulls a new paper", () => {
    const r = planPull([paper()], { stored: new Set(), bankExamSlugs: known });
    expect(r.pull.map((p) => p.examId)).toEqual(["exam_1700000000000"]);
  });

  it("only re-acknowledges a paper already stored (its earlier ack was lost)", () => {
    const r = planPull([paper()], { stored: new Set(["exam_1700000000000"]), bankExamSlugs: known });
    expect(r.pull).toEqual([]);
    expect(r.ack.map((p) => p.examId)).toEqual(["exam_1700000000000"]);
  });

  it("skips an exam the vault does not know, and a file without a link", () => {
    const r = planPull(
      [paper({ bankExam: "other" }), paper({ examId: "exam_2", files: [{ path: "p", name: "a.pdf", type: "application/pdf", size: 1, url: null }] })],
      { stored: new Set(), bankExamSlugs: known },
    );
    expect(r.pull).toEqual([]);
    expect(r.skip.map((s) => s.examId).sort()).toEqual(["exam_1700000000000", "exam_2"]);
  });
});

describe("briefMarkdown", () => {
  const md = briefMarkdown({
    paper: paper() as never,
    bankExamName: "NDA",
    localFiles: ["pages/01.pdf"],
  });

  it("names the exam, the question count and the files, in order", () => {
    expect(md).toContain("Maths Test 4");
    expect(md).toContain("3 questions");
    expect(md).toContain("pages/01.pdf");
    expect(md).toContain("NDA");
  });

  it("never carries the answer key", () => {
    expect(md).not.toMatch(/"1":\s*"A"/);
    expect(md).not.toMatch(/answerKey/);
    expect(md).not.toMatch(/\bQ1\s*[:=]\s*A\b/);
  });
});

describe("checkTags", () => {
  it("passes questions numbered 1..N matching the exam", () => {
    expect(checkTags(3, [{ q: 1 }, { q: 2 }, { q: 3 }]).ok).toBe(true);
  });
  it("refuses a short, long, gapped or repeated set", () => {
    expect(checkTags(3, [{ q: 1 }, { q: 2 }]).ok).toBe(false);
    expect(checkTags(2, [{ q: 1 }, { q: 2 }, { q: 3 }]).ok).toBe(false);
    expect(checkTags(3, [{ q: 1 }, { q: 2 }, { q: 4 }]).ok).toBe(false);
    expect(checkTags(2, [{ q: 1 }, { q: 1 }]).ok).toBe(false);
  });
});

describe("compareWithKey", () => {
  it("lists every question where our answer differs from the tracker's key", () => {
    const r = compareWithKey({ "1": "A", "2": "C", "3": "B" }, [
      { q: 1, answer: "A" }, { q: 2, answer: "D" }, { q: 3, answer: null },
    ]);
    expect(r).toEqual([{ q: 2, key: "C", ours: "D" }, { q: 3, key: "B", ours: null }]);
  });
  it("says nothing for a question the key leaves blank", () => {
    expect(compareWithKey({}, [{ q: 1, answer: "A" }])).toEqual([]);
  });
});
