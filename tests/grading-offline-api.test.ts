import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  BLANK_INK,
  GRADE_SCHEMA,
  SCHEME_SCHEMA,
  batchCost,
  gradeRequest,
  gradingRules,
  imageTokens,
  isBlankPage,
  readBatchLine,
  schemeRequest,
  type Usage,
} from "../scripts/grading/offline/api";
import { sampleScheme } from "./helpers/offlineScheme";

const GRADING_MD = [
  "# Grading answer sheets",
  "## The routine",
  "Run grading:pull.",
  "## grade.json",
  "The grade file.",
  "## Marking rules",
  "1. Mark what is written.",
  "## Rejecting a sheet",
  "Use --reject.",
  "## Privacy",
  "Scans go after 30 days.",
  "## Ledger",
  "- 2026-12-23: a learning.",
].join("\n");

describe("gradingRules", () => {
  it("keeps the marking sections and the ledger, not the online routine", () => {
    const rules = gradingRules(GRADING_MD);
    expect(rules).toContain("## grade.json");
    expect(rules).toContain("1. Mark what is written.");
    expect(rules).toContain("- 2026-12-23: a learning.");
    expect(rules).not.toContain("grading:pull");
    expect(rules).not.toContain("--reject");
    expect(rules).not.toContain("30 days");
  });

  it("fails loudly when GRADING.md's headings change", () => {
    expect(() => gradingRules("# Nothing here")).toThrow(/GRADING.md/);
  });

  it("cuts the real GRADING.md: the marking rules and feedback style are in, rejection is out", () => {
    const rules = gradingRules(readFileSync("scripts/grading/GRADING.md", "utf8"));
    expect(rules).toContain("## Marking rules");
    expect(rules).toContain("## Feedback style");
    expect(rules).toContain("## Ledger");
    expect(rules).not.toContain("## Rejecting a sheet");
    expect(rules).not.toContain("## The routine");
  });
});

const page = (n: number) => ({ page: n, base64: `IMG${n}` });

describe("gradeRequest", () => {
  const req = gradeRequest({ rules: "RULES", scheme: sampleScheme(), pages: [page(1), page(3)], model: "claude-opus-5-6", effort: "high" });

  it("asks for the grade as JSON, at the chosen model and effort, with adaptive thinking", () => {
    expect(req.model).toBe("claude-opus-5-6");
    expect(req.thinking).toEqual({ type: "adaptive" });
    expect(req.output_config).toEqual({ effort: "high", format: { type: "json_schema", schema: GRADE_SCHEMA } });
  });

  it("puts the rules and the scheme in a cached system prompt, shared by every sheet of the class", () => {
    expect(req.system).toHaveLength(2);
    expect(req.system[0]).toMatchObject({ type: "text" });
    expect(req.system[0].text).toContain("RULES");
    expect(req.system[1].text).toContain('"number": "2.1"');
    expect(req.system[1].cache_control).toEqual({ type: "ephemeral", ttl: "1h" });
  });

  it("labels each page with its own number, so a skipped page keeps the numbering", () => {
    const content = req.messages[0].content;
    expect(content[0]).toEqual({ type: "text", text: "Page 1" });
    expect(content[1]).toEqual({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: "IMG1" } });
    expect(content[2]).toEqual({ type: "text", text: "Page 3" });
    expect(content.at(-1)?.type).toBe("text");
  });

  it("never carries the student's name", () => {
    expect(JSON.stringify(req)).not.toMatch(/student name|Aarav/i);
  });

  it("on a retry, shows the earlier answer and every problem found", () => {
    const retry = gradeRequest({
      rules: "RULES",
      scheme: sampleScheme(),
      pages: [page(1)],
      model: "claude-opus-5-6",
      effort: "high",
      retry: { previous: '{"grades":[]}', errors: ["Q.1.1 has no grade.", "Q.1.2 has no grade."] },
    });
    const last = retry.messages[0].content.at(-1) as { text: string };
    expect(last.text).toContain('{"grades":[]}');
    expect(last.text).toContain("- Q.1.1 has no grade.\n- Q.1.2 has no grade.");
  });
});

describe("schemeRequest", () => {
  it("sends the question paper's pages and asks for the scheme as JSON", () => {
    const req = schemeRequest({ rules: "RULES", pages: [page(1), page(2)], model: "claude-opus-5-6", effort: "high" });
    expect(req.output_config.format).toEqual({ type: "json_schema", schema: SCHEME_SCHEMA });
    expect(req.messages[0].content.filter((b) => b.type === "image")).toHaveLength(2);
    expect(req.system[0].text).toContain("RULES");
  });
});

describe("the output schemas", () => {
  it("close every object and use only keywords structured outputs accept", () => {
    const walk = (node: unknown, path: string): string[] => {
      if (!node || typeof node !== "object") return [];
      const n = node as Record<string, unknown>;
      const bad: string[] = [];
      if (n.type === "object" && n.additionalProperties !== false) bad.push(`${path}: additionalProperties`);
      for (const k of ["minimum", "maximum", "minLength", "maxLength", "nullable", "multipleOf"]) if (k in n) bad.push(`${path}: ${k}`);
      for (const [k, v] of Object.entries(n)) bad.push(...walk(v, `${path}.${k}`));
      return bad;
    };
    expect(walk(GRADE_SCHEMA, "grade")).toEqual([]);
    expect(walk(SCHEME_SCHEMA, "scheme")).toEqual([]);
  });
});

const message = (over: Record<string, unknown>) =>
  JSON.stringify({
    custom_id: "g-0-1",
    result: {
      type: "succeeded",
      message: {
        stop_reason: "end_turn",
        content: [{ type: "thinking", thinking: "" }, { type: "text", text: '{"a":1}' }],
        usage: { input_tokens: 100, output_tokens: 50 },
        ...over,
      },
    },
  });

describe("readBatchLine", () => {
  it("reads the JSON from the last text block of a finished answer", () => {
    expect(readBatchLine(message({}))).toEqual({ id: "g-0-1", ok: true, json: { a: 1 }, text: '{"a":1}', usage: { input_tokens: 100, output_tokens: 50 } });
  });

  it("treats a refusal, a cut-off and a schema failure as failed, keeping the usage for the bill", () => {
    for (const [stop, why] of [
      ["refusal", "Claude declined"],
      ["max_tokens", "cut off"],
      ["schema_enforcement_failed", "did not match"],
    ]) {
      const r = readBatchLine(message({ stop_reason: stop }));
      expect(r.ok).toBe(false);
      expect(!r.ok && r.error).toMatch(new RegExp(why));
      expect(r.usage).toEqual({ input_tokens: 100, output_tokens: 50 });
    }
  });

  it("reports a request that errored or expired", () => {
    const errored = readBatchLine(JSON.stringify({ custom_id: "s-0", result: { type: "errored", error: { error: { type: "invalid_request_error", message: "bad image" } } } }));
    expect(errored).toEqual({ id: "s-0", ok: false, error: "API error: invalid_request_error: bad image", usage: null });
    expect(readBatchLine(JSON.stringify({ custom_id: "s-0", result: { type: "expired" } }))).toMatchObject({ ok: false, error: "expired" });
  });

  it("reports unreadable JSON", () => {
    const r = readBatchLine(message({ content: [{ type: "text", text: "{not json" }] }));
    expect(!r.ok && r.error).toMatch(/not valid JSON/);
  });
});

describe("batchCost", () => {
  it("bills at half price, with 1-hour cache writes at 2x and reads at a tenth", () => {
    const usage: Usage = {
      input_tokens: 1_000_000,
      output_tokens: 100_000,
      cache_creation_input_tokens: 1_000_000,
      cache_read_input_tokens: 1_000_000,
      cache_creation: { ephemeral_1h_input_tokens: 1_000_000, ephemeral_5m_input_tokens: 0 },
    };
    // Opus 5.6: $4 in, $20 out. (4 + 8 + 0.4 + 2) / 2 = 7.2
    expect(batchCost(usage, "claude-opus-5-6")).toBeCloseTo(7.2, 6);
  });

  it("prices a 5-minute cache write at 1.25x", () => {
    const usage: Usage = { input_tokens: 0, output_tokens: 0, cache_creation_input_tokens: 1_000_000, cache_creation: { ephemeral_5m_input_tokens: 1_000_000, ephemeral_1h_input_tokens: 0 } };
    expect(batchCost(usage, "claude-sonnet-5-6")).toBeCloseTo(1.25, 6);
  });

  it("refuses a model it has no price for, rather than billing it at zero", () => {
    expect(() => batchCost({ input_tokens: 1, output_tokens: 1 }, "claude-unknown")).toThrow(/price/);
  });
});

describe("pages", () => {
  it("counts an image's tokens the way the API does", () => {
    expect(imageTokens(1240, 1754)).toBe(45 * 63);
  });

  it("skips only a page that is almost pure white", () => {
    expect(BLANK_INK).toBe(0.001);
    expect(isBlankPage(0.0004)).toBe(true);
    // UT2 at full size: the faintest answer page measured 2.2%, a one-line answer on ruled paper 3.5%.
    expect(isBlankPage(0.022)).toBe(false);
  });
});
