/**
 * Data API Phase 6b, reports back: a partner tells us a question is wrong
 * through POST /v1/reports, and reads what we did about it. These are the
 * rules that need no database: what a report must look like, how it goes
 * back out, the list cursor, and what the superadmin may set.
 */
import { describe, it, expect } from "vitest";
import {
  REPORT_CATEGORIES,
  REPORT_STATUSES,
  REPORT_DETAILS_MAX,
  REPORT_REFERENCE_MAX,
  REPORT_NOTE_MAX,
  decodeReportCursor,
  encodeReportCursor,
  parseReportInput,
  parseReportsQuery,
  reportReply,
  validateResolution,
} from "@/lib/dataApi/reports";

const QID = "0b6c3a51-2f0e-4c1a-9d7e-3f5a1b2c4d6e";

describe("the categories and statuses", () => {
  it("are the ones the database allows", () => {
    expect(Object.keys(REPORT_CATEGORIES)).toEqual([
      "wrong_answer",
      "wrong_solution",
      "typo",
      "figure",
      "classification",
      "sitting_details",
      "other",
    ]);
    expect(Object.keys(REPORT_STATUSES)).toEqual(["open", "fixed", "no_change", "duplicate"]);
  });

  it("have a plain label each", () => {
    for (const label of [...Object.values(REPORT_CATEGORIES), ...Object.values(REPORT_STATUSES)]) {
      expect(label.length).toBeGreaterThan(2);
      expect(label).not.toMatch(/[—–]/);
    }
  });
});

describe("parseReportInput", () => {
  const good = { question_id: QID, category: "wrong_answer", details: "  The key says B; the working gives C.  " };

  it("accepts a good report, trimmed, with no reference", () => {
    expect(parseReportInput(good)).toEqual({
      ok: true,
      value: { questionId: QID, category: "wrong_answer", details: "The key says B; the working gives C.", reference: null },
    });
  });

  it("keeps the partner's own reference, trimmed", () => {
    const r = parseReportInput({ ...good, reference: "  TICKET-881 " });
    expect(r).toMatchObject({ ok: true, value: { reference: "TICKET-881" } });
  });

  it("treats an empty reference as none", () => {
    expect(parseReportInput({ ...good, reference: "  " })).toMatchObject({ ok: true, value: { reference: null } });
    expect(parseReportInput({ ...good, reference: null })).toMatchObject({ ok: true, value: { reference: null } });
  });

  it("refuses a body that is not an object", () => {
    for (const body of [null, "x", 3, [good]]) expect(parseReportInput(body)).toMatchObject({ ok: false });
  });

  it("refuses a missing or malformed question id", () => {
    expect(parseReportInput({ ...good, question_id: undefined })).toMatchObject({ ok: false, message: expect.stringContaining("question_id") });
    expect(parseReportInput({ ...good, question_id: "42" })).toMatchObject({ ok: false, message: expect.stringContaining("question_id") });
  });

  it("refuses an unknown category, naming the ones it takes", () => {
    const r = parseReportInput({ ...good, category: "wrong-answer" });
    expect(r).toMatchObject({ ok: false });
    if (!r.ok) expect(r.message).toContain("wrong_answer");
  });

  it("refuses empty or over-long details", () => {
    expect(parseReportInput({ ...good, details: "   " })).toMatchObject({ ok: false, message: expect.stringContaining("details") });
    expect(parseReportInput({ ...good, details: 5 })).toMatchObject({ ok: false });
    expect(parseReportInput({ ...good, details: "x".repeat(REPORT_DETAILS_MAX) })).toMatchObject({ ok: true });
    expect(parseReportInput({ ...good, details: "x".repeat(REPORT_DETAILS_MAX + 1) })).toMatchObject({ ok: false });
  });

  it("refuses an over-long or non-text reference", () => {
    expect(parseReportInput({ ...good, reference: "r".repeat(REPORT_REFERENCE_MAX) })).toMatchObject({ ok: true });
    expect(parseReportInput({ ...good, reference: "r".repeat(REPORT_REFERENCE_MAX + 1) })).toMatchObject({ ok: false });
    expect(parseReportInput({ ...good, reference: 12 })).toMatchObject({ ok: false });
  });
});

describe("reportReply", () => {
  const row = {
    id: "9a1f0000-0000-4000-8000-000000000001",
    question_id: QID,
    exam_id: "e1",
    category: "typo",
    details: "Option C has a stray bracket.",
    reference: "T-1",
    status: "fixed",
    resolution_note: "Fixed. The change reaches you in tonight's feed.",
    created_at: "2031-02-03T06:30:00+00:00",
    resolved_at: "2031-02-04T05:00:00+00:00",
  };

  it("names the exam by its slug and hands back our note", () => {
    expect(reportReply(row, "nda")).toEqual({
      id: row.id,
      question_id: QID,
      exam: "nda",
      category: "typo",
      details: "Option C has a stray bracket.",
      reference: "T-1",
      status: "fixed",
      note: "Fixed. The change reaches you in tonight's feed.",
      created_at: row.created_at,
      resolved_at: row.resolved_at,
    });
  });

  it("sends null where nothing is set yet", () => {
    const open = reportReply({ ...row, reference: null, status: "open", resolution_note: null, resolved_at: null }, "nda");
    expect(open).toMatchObject({ reference: null, status: "open", note: null, resolved_at: null });
  });
});

describe("the list cursor", () => {
  it("round-trips a position", () => {
    const pos = { at: "2031-02-03T06:30:00.123456+00:00", id: "9a1f0000-0000-4000-8000-000000000001" };
    expect(decodeReportCursor(encodeReportCursor(pos))).toEqual(pos);
  });

  it("refuses anything that is not one of ours", () => {
    for (const bad of ["", "abc", Buffer.from("{}").toString("base64url"), Buffer.from('{"at":"x","id":"y"}').toString("base64url")]) {
      expect(decodeReportCursor(bad), bad).toBeNull();
    }
  });
});

describe("parseReportsQuery", () => {
  const q = (s: string) => new URLSearchParams(s);

  it("defaults to 50, any status, from the newest", () => {
    expect(parseReportsQuery(q(""))).toEqual({ ok: true, limit: 50, status: null, cursor: null });
  });

  it("takes a limit up to 100, a status and a cursor", () => {
    const cursor = encodeReportCursor({ at: "2031-02-03T06:30:00+00:00", id: "9a1f0000-0000-4000-8000-000000000001" });
    expect(parseReportsQuery(q(`limit=100&status=open&cursor=${cursor}`))).toMatchObject({ ok: true, limit: 100, status: "open" });
  });

  it("refuses a bad limit, status or cursor", () => {
    for (const s of ["limit=0", "limit=101", "limit=x", "status=closed", "cursor=nope"]) {
      expect(parseReportsQuery(q(s)), s).toMatchObject({ ok: false });
    }
  });
});

describe("validateResolution", () => {
  it("takes a closing status with an optional note, trimmed", () => {
    expect(validateResolution("fixed", "  Key changed to C. ")).toEqual({ ok: true, status: "fixed", note: "Key changed to C." });
    expect(validateResolution("no_change", "")).toEqual({ ok: true, status: "no_change", note: null });
    expect(validateResolution("duplicate", null)).toEqual({ ok: true, status: "duplicate", note: null });
  });

  it("refuses open (a report is reopened by no one) and unknown statuses", () => {
    expect(validateResolution("open", "x")).toMatchObject({ ok: false });
    expect(validateResolution("closed", "x")).toMatchObject({ ok: false });
  });

  it("refuses an over-long note", () => {
    expect(validateResolution("fixed", "n".repeat(REPORT_NOTE_MAX))).toMatchObject({ ok: true });
    expect(validateResolution("fixed", "n".repeat(REPORT_NOTE_MAX + 1))).toMatchObject({ ok: false });
  });
});
