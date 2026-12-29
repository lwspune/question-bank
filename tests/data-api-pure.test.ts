/**
 * Data API, phase 2: the pure pieces every route shares. The field names,
 * error codes and statuses are the partner guide's (the API contract):
 * https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX
 */
import { describe, it, expect } from "vitest";
import { decodeCursor, encodeCursor } from "@/lib/dataApi/cursor";
import { errorBody, errorStatus, DATA_API_ERRORS } from "@/lib/dataApi/errors";
import { keyHashFromHeader, newApiKey } from "@/lib/dataApi/keys";
import { buildDataQuestion, monthNumber, type DataQuestionRow } from "@/lib/dataApi/payload";
import { DATA_LANGUAGES, isDataLanguage, languageName, parseSnapshotLang } from "@/lib/dataApi/languages";
import { dataHostDecision, isDataHost, isDataApiRequestHost } from "@/lib/sites/data";

describe("cursor", () => {
  it("round-trips a feed position", () => {
    const c = encodeCursor({ xid: "5184321", id: "77" });
    expect(c).toMatch(/^c_[0-9a-f]{32}$/);
    expect(decodeCursor(c)).toEqual({ xid: "5184321", id: "77" });
  });

  it("keeps the order of positions in the order of strings", () => {
    const a = encodeCursor({ xid: "9", id: "500" });
    const b = encodeCursor({ xid: "10", id: "1" });
    expect(a < b).toBe(true);
  });

  it("refuses anything that is not one of ours", () => {
    for (const bad of ["", "c_", "c_xyz", "c_" + "0".repeat(31), "C_" + "0".repeat(32), "c_" + "0".repeat(32) + "0", null, undefined]) {
      expect(decodeCursor(bad as string)).toBeNull();
    }
  });
});

describe("errors", () => {
  it("answers each code with the guide's status", () => {
    expect(errorStatus("bad_request")).toBe(400);
    expect(errorStatus("invalid_key")).toBe(401);
    expect(errorStatus("key_cancelled")).toBe(401);
    expect(errorStatus("exam_not_licensed")).toBe(403);
    expect(errorStatus("licence_ended")).toBe(403);
    expect(errorStatus("licence_suspended")).toBe(403);
    expect(errorStatus("outside_sync_window")).toBe(403);
    expect(errorStatus("not_found")).toBe(404);
    expect(errorStatus("no_translations")).toBe(404);
    expect(errorStatus("cursor_expired")).toBe(410);
    expect(errorStatus("rate_limited")).toBe(429);
    expect(errorStatus("daily_limit")).toBe(429);
    expect(errorStatus("server_error")).toBe(500);
    expect(errorStatus("snapshot_not_ready")).toBe(503);
  });

  it("wraps a code in the guide's envelope, with a message for every code", () => {
    expect(errorBody("not_found")).toEqual({ ok: false, error: { code: "not_found", message: expect.any(String) } });
    expect(errorBody("bad_request", "cursor is missing").error.message).toBe("cursor is missing");
    for (const code of Object.keys(DATA_API_ERRORS)) expect(errorBody(code as never).error.message.length).toBeGreaterThan(5);
  });
});

describe("keys", () => {
  it("makes a key, shown once, with its hash and a short prefix to display", () => {
    const k = newApiKey();
    expect(k.raw).toMatch(/^pqv_live_[0-9a-f]{40}$/);
    expect(k.hash).toMatch(/^[0-9a-f]{64}$/);
    expect(k.prefix).toBe(k.raw.slice(0, 13));
    expect(keyHashFromHeader(`Bearer ${k.raw}`)).toBe(k.hash);
  });

  it("reads only a bearer key of our shape", () => {
    expect(keyHashFromHeader(null)).toBeNull();
    expect(keyHashFromHeader("")).toBeNull();
    expect(keyHashFromHeader("Basic abc")).toBeNull();
    expect(keyHashFromHeader("Bearer ")).toBeNull();
    expect(keyHashFromHeader("Bearer not-a-key")).toBeNull();
    expect(keyHashFromHeader(`bearer pqv_live_${"a".repeat(40)}`)).toMatch(/^[0-9a-f]{64}$/);
  });
});

const ROW: DataQuestionRow = {
  id: "0b7f3c2e-5d1a-4c8e-9a62-1f0e7d3b4a51",
  created_at: "2026-01-01T00:00:00Z",
  exam_name: "JEE Mains",
  subject_name: "Physics",
  chapter_name: "Current Electricity",
  subtopic_name: "Resistance and Resistivity",
  pyq_year: 2025,
  pyq_month: "January",
  pyq_note: "22 Jan Shift 1",
  question_format: "mcq",
  difficulty: "MODERATE",
  context: null,
  text: "A wire of resistance \\(R\\) is stretched to twice its length. Its new resistance is",
  image_url: null,
  solution: "The resistance becomes \\(4R\\).",
  solution_image_url: null,
  numeric_answer: null,
  numeric_answer_max: null,
  cancelled_note: null,
  options: [
    { label: "C", text: "\\(4R\\)", image_url: null, is_correct: true },
    { label: "A", text: "\\(R/2\\)", image_url: null, is_correct: false },
    { label: "D", text: "\\(2R\\)", image_url: null, is_correct: false },
    { label: "B", text: "\\(R\\)", image_url: null, is_correct: false },
  ],
  version: 3,
  updated_at: "2026-12-10T13:10:00Z",
};
const SUPABASE = "https://proj.supabase.co";

describe("the question object", () => {
  it("matches the guide's example, field for field", () => {
    expect(buildDataQuestion(ROW, SUPABASE)).toEqual({
      id: ROW.id,
      version: 3,
      updated_at: "2026-12-10T13:10:00Z",
      exam: { slug: "jee-mains", name: "JEE Mains" },
      subject: "Physics",
      chapter: "Current Electricity",
      subtopic: "Resistance and Resistivity",
      sitting: { year: 2025, month: 1, label: "22 Jan Shift 1" },
      format: "mcq",
      difficulty: "moderate",
      context: null,
      text: ROW.text,
      image: null,
      options: [
        { label: "A", text: "\\(R/2\\)", image: null },
        { label: "B", text: "\\(R\\)", image: null },
        { label: "C", text: "\\(4R\\)", image: null },
        { label: "D", text: "\\(2R\\)", image: null },
      ],
      correct_options: ["C"],
      numeric_answer: null,
      solution: ROW.solution,
      solution_image: null,
      notice: null,
      free_mark: false,
      translations: {},
    });
  });

  it("gives every correct label of a multi-answer question", () => {
    const q = buildDataQuestion(
      { ...ROW, question_format: "msq", options: ROW.options.map((o) => ({ ...o, is_correct: o.label !== "A" })) },
      SUPABASE,
    );
    expect(q.format).toBe("msq");
    expect(q.correct_options).toEqual(["B", "C", "D"]);
  });

  it("gives a numeric answer, with its range, and no options", () => {
    const q = buildDataQuestion(
      { ...ROW, question_format: "numeric", numeric_answer: "2.5", numeric_answer_max: 2.6, options: [] },
      SUPABASE,
    );
    expect(q.options).toEqual([]);
    expect(q.correct_options).toEqual([]);
    expect(q.numeric_answer).toEqual({ value: 2.5, max: 2.6 });
    expect(buildDataQuestion({ ...ROW, question_format: "numeric", numeric_answer: 4, options: [] }, SUPABASE).numeric_answer).toEqual({
      value: 4,
      max: null,
    });
  });

  it("calls a subjective question written", () => {
    const q = buildDataQuestion({ ...ROW, question_format: "subjective", options: [] }, SUPABASE);
    expect(q.format).toBe("written");
    expect(q.options).toEqual([]);
    expect(q.numeric_answer).toBeNull();
  });

  it("turns stored figure paths into links, and leaves an outside link alone", () => {
    const q = buildDataQuestion(
      {
        ...ROW,
        image_url: "org/q1.png",
        solution_image_url: "https://elsewhere.test/s.png",
        options: [{ label: "A", text: "x", image_url: "org/a.png", is_correct: true }],
      },
      SUPABASE,
    );
    expect(q.image).toBe("https://proj.supabase.co/storage/v1/object/public/question-images/org/q1.png");
    expect(q.solution_image).toBe("https://elsewhere.test/s.png");
    expect(q.options[0].image).toBe("https://proj.supabase.co/storage/v1/object/public/question-images/org/a.png");
  });

  it("marks a withdrawn question free, with its notice", () => {
    const q = buildDataQuestion({ ...ROW, cancelled_note: "Dropped by the exam body.", options: ROW.options.map((o) => ({ ...o, is_correct: false })) }, SUPABASE);
    expect(q.free_mark).toBe(true);
    expect(q.notice).toBe("Dropped by the exam body.");
    expect(q.correct_options).toEqual([]);
  });

  it("never publishes a source note as the sitting label, and defaults the version", () => {
    const q = buildDataQuestion(
      { ...ROW, pyq_note: "Transcribed from the Oswaal question bank 2024 edition, answers derived by our team", version: null, updated_at: null },
      SUPABASE,
    );
    expect(q.sitting.label).toBeNull();
    expect(q.version).toBe(1);
    expect(q.updated_at).toBe("2026-01-01T00:00:00Z");
  });

  it("reads month names in full or short", () => {
    expect(monthNumber("May")).toBe(5);
    expect(monthNumber("Apr")).toBe(4);
    expect(monthNumber("september")).toBe(9);
    expect(monthNumber("Sept")).toBe(9);
    expect(monthNumber(null)).toBeNull();
    expect(monthNumber("Spring")).toBeNull();
  });
});

describe("the data host", () => {
  it("knows its own names", () => {
    expect(isDataHost("data.pyqvault.com")).toBe(true);
    expect(isDataHost("DATA.pyqvault.com:443")).toBe(true);
    expect(isDataHost("data.localhost:3000")).toBe(true);
    expect(isDataHost("www.pyqvault.com")).toBe(false);
    expect(isDataHost(null)).toBe(false);
  });

  it("sends /v1 to the API and unknown paths to a 404 (the portal: data-portal-pure.test.ts)", () => {
    expect(dataHostDecision("/v1/exams", "")).toEqual({ kind: "rewrite", path: "/api/data/v1/exams" });
    expect(dataHostDecision("/v1/changes", "?exam=nda&cursor=c_1")).toEqual({
      kind: "rewrite",
      path: "/api/data/v1/changes?exam=nda&cursor=c_1",
    });
    expect(dataHostDecision("/browse", "")).toEqual({ kind: "rewrite", path: "/api/data/not-found" });
    expect(dataHostDecision("/v1x", "")).toEqual({ kind: "rewrite", path: "/api/data/not-found" });
  });

  it("answers the API only on the data host, or locally", () => {
    expect(isDataApiRequestHost("data.pyqvault.com")).toBe(true);
    expect(isDataApiRequestHost("localhost:3000")).toBe(true);
    expect(isDataApiRequestHost("www.pyqvault.com")).toBe(false);
    expect(isDataApiRequestHost("createquestionpaper.pyqvault.com")).toBe(false);
  });
});

describe("languages", () => {
  it("are the five the bank holds translations in, by code", () => {
    expect(DATA_LANGUAGES.map((l) => l.code)).toEqual(["hi", "mr", "te", "bn", "ml"]);
    expect(languageName("te")).toBe("Telugu");
    expect(isDataLanguage("hi")).toBe(true);
    expect(isDataLanguage("en")).toBe(false);
    expect(isDataLanguage("fr")).toBe(false);
  });

  it("reads a snapshot's ?lang=: none or en is the English file, a known code its own file", () => {
    expect(parseSnapshotLang(null)).toEqual({ ok: true, lang: "en" });
    expect(parseSnapshotLang("en")).toEqual({ ok: true, lang: "en" });
    expect(parseSnapshotLang("mr")).toEqual({ ok: true, lang: "mr" });
    expect(parseSnapshotLang("MR")).toEqual({ ok: false });
    expect(parseSnapshotLang("fr")).toEqual({ ok: false });
  });
});

describe("the question's translations", () => {
  const TRANSLATED: DataQuestionRow = {
    ...ROW,
    translations: {
      hi: { text: "तार को दोगुना खींचा जाता है", context: null, solution: "प्रतिरोध \\(4R\\) हो जाता है।", options: { C: "\\(4R\\)", A: "\\(R/2\\)" } },
      mr: { text: "तार ताणली", context: "संदर्भ", solution: null, options: {} },
    },
  };

  it("carries only the languages asked for, each with every option label in order", () => {
    const q = buildDataQuestion(TRANSLATED, SUPABASE, ["hi"]);
    expect(q.translations).toEqual({
      hi: {
        text: "तार को दोगुना खींचा जाता है",
        context: null,
        solution: "प्रतिरोध \\(4R\\) हो जाता है।",
        options: [
          { label: "A", text: "\\(R/2\\)" },
          { label: "B", text: null },
          { label: "C", text: "\\(4R\\)" },
          { label: "D", text: null },
        ],
      },
    });
  });

  it("leaves out a language the question has no translation in", () => {
    expect(Object.keys(buildDataQuestion(TRANSLATED, SUPABASE, ["mr", "te"]).translations)).toEqual(["mr"]);
  });

  it("carries none when no language is asked for, as in the shared English file", () => {
    expect(buildDataQuestion(TRANSLATED, SUPABASE).translations).toEqual({});
    expect(buildDataQuestion(TRANSLATED, SUPABASE, []).translations).toEqual({});
  });

  it("gives a numeric or written question no option list in any language", () => {
    const q = buildDataQuestion({ ...TRANSLATED, question_format: "numeric", numeric_answer: 4, options: [] }, SUPABASE, ["hi"]);
    expect(q.translations.hi?.options).toEqual([]);
  });
});
