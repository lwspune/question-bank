import { describe, expect, it } from "vitest";
import { GRADE_SCHEMA, gradeJob, schemeJob } from "../scripts/grading/offline/api";
import { anthropicParams, readAnthropicBatchLine, readAnthropicMessage } from "../scripts/grading/offline/providers/anthropic";
import { deepseekBody } from "../scripts/grading/offline/providers/deepseek";
import { openaiBatchLine, openaiBody, readCompletion, readOpenAIBatchLine } from "../scripts/grading/offline/providers/openai";
import { PROVIDERS, graderChange, providerFor } from "../scripts/grading/offline/providers";
import { sampleScheme } from "./helpers/offlineScheme";

const page = (n: number) => ({ page: n, base64: `IMG${n}` });
const job = gradeJob({ id: "g-0-1-0", rules: "RULES", scheme: sampleScheme(), pages: [page(1), page(3)] });
const settings = { model: "m-1", effort: "high", maxTokens: 32000 };

describe("Anthropic", () => {
  const p = anthropicParams(job, { ...settings, model: "claude-opus-5-6" });

  it("asks for the grade as strict JSON, at the chosen model and effort, with adaptive thinking", () => {
    expect(p.model).toBe("claude-opus-5-6");
    expect(p.thinking).toEqual({ type: "adaptive" });
    expect(p.output_config).toEqual({ effort: "high", format: { type: "json_schema", schema: GRADE_SCHEMA } });
    expect(p.max_tokens).toBe(32000);
  });

  it("puts the rules and the scheme in a system prompt cached for an hour", () => {
    expect(p.system).toHaveLength(2);
    expect(p.system[0].text).toContain("RULES");
    expect(p.system[1].text).toContain('"number": "2.1"');
    expect(p.system[1].cache_control).toEqual({ type: "ephemeral", ttl: "1h" });
  });

  it("labels each page with its own number", () => {
    const content = p.messages[0].content;
    expect(content[0]).toEqual({ type: "text", text: "Page 1" });
    expect(content[1]).toEqual({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: "IMG1" } });
    expect(content[2]).toEqual({ type: "text", text: "Page 3" });
    expect(content.at(-1)).toEqual({ type: "text", text: job.ask });
  });

  it("a scheme draft has one system block and no cache mark", () => {
    const s = anthropicParams(schemeJob({ id: "s-0", rules: "RULES", pages: [page(1)] }), settings);
    expect(s.system).toHaveLength(1);
    expect(s.system[0].cache_control).toBeUndefined();
  });

  const message = (over: Record<string, unknown>) => ({
    stop_reason: "end_turn",
    content: [{ type: "thinking", thinking: "" }, { type: "text", text: '{"a":1}' }],
    usage: { input_tokens: 100, output_tokens: 50, cache_read_input_tokens: 7, cache_creation_input_tokens: 9, cache_creation: { ephemeral_1h_input_tokens: 9 } },
    ...over,
  });
  const usage = { input: 100, output: 50, cacheRead: 7, cacheWrite1h: 9, cacheWrite5m: 0 };

  it("reads the last text block of a finished answer, with the usage", () => {
    expect(readAnthropicMessage("g", message({}))).toEqual({ id: "g", ok: true, text: '{"a":1}', usage });
  });

  it("treats a refusal, a cut-off and a schema failure as failed, keeping the usage", () => {
    for (const [stop, why] of [
      ["refusal", "declined"],
      ["max_tokens", "cut off"],
      ["schema_enforcement_failed", "did not match"],
    ]) {
      const r = readAnthropicMessage("g", message({ stop_reason: stop }));
      expect(r).toMatchObject({ ok: false, error: expect.stringMatching(why), usage });
    }
  });

  it("reads a batch line, and reports one that errored or expired", () => {
    expect(readAnthropicBatchLine(JSON.stringify({ custom_id: "g-1", result: { type: "succeeded", message: message({}) } }))).toMatchObject({ id: "g-1", ok: true });
    const errored = readAnthropicBatchLine(JSON.stringify({ custom_id: "s-0", result: { type: "errored", error: { error: { type: "invalid_request_error", message: "bad image" } } } }));
    expect(errored).toEqual({ id: "s-0", ok: false, error: "API error: invalid_request_error: bad image", usage: null });
    expect(readAnthropicBatchLine(JSON.stringify({ custom_id: "s-0", result: { type: "expired" } }))).toMatchObject({ ok: false, error: "expired" });
  });
});

describe("OpenAI", () => {
  const body = openaiBody(job, settings);

  it("asks for the grade in OpenAI's strict JSON mode, at the chosen model and effort", () => {
    expect(body.model).toBe("m-1");
    expect(body.reasoning_effort).toBe("high");
    expect(body.max_completion_tokens).toBe(32000);
    expect(body.response_format).toEqual({ type: "json_schema", json_schema: { name: "grade", strict: true, schema: GRADE_SCHEMA } });
  });

  it("sends no effort when none was chosen: models without it reject the field", () => {
    expect(openaiBody(job, { ...settings, effort: null })).not.toHaveProperty("reasoning_effort");
  });

  it("puts the rules and then the scheme first, so every sheet of a class shares the start OpenAI caches", () => {
    expect(body.messages[0].role).toBe("system");
    const system = body.messages[0].content as string;
    expect(system.indexOf("RULES")).toBeLessThan(system.indexOf('"number": "2.1"'));
  });

  it("sends each page as a full-detail image after its label, then the ask", () => {
    const content = body.messages[1].content as unknown[];
    expect(content[0]).toEqual({ type: "text", text: "Page 1" });
    expect(content[1]).toEqual({ type: "image_url", image_url: { url: "data:image/jpeg;base64,IMG1", detail: "high" } });
    expect(content[2]).toEqual({ type: "text", text: "Page 3" });
    expect(content.at(-1)).toEqual({ type: "text", text: job.ask });
  });

  it("wraps a request as one line of a batch file", () => {
    expect(openaiBatchLine(job, settings)).toEqual({ custom_id: "g-0-1-0", method: "POST", url: "/v1/chat/completions", body });
  });

  const completion = (over: Record<string, unknown> = {}, msg: Record<string, unknown> = {}) => ({
    choices: [{ finish_reason: "stop", message: { role: "assistant", content: '{"a":1}', refusal: null, ...msg } }],
    usage: { prompt_tokens: 1000, completion_tokens: 300, prompt_tokens_details: { cached_tokens: 800 } },
    ...over,
  });
  const usage = { input: 200, output: 300, cacheRead: 800, cacheWrite1h: 0, cacheWrite5m: 0 };

  it("reads a finished answer, splitting cached from fresh input", () => {
    expect(readCompletion("g", completion())).toEqual({ id: "g", ok: true, text: '{"a":1}', usage });
  });

  it("treats a refusal, a cut-off and a content filter as failed, keeping the usage", () => {
    expect(readCompletion("g", completion({}, { refusal: "I can't help", content: null }))).toMatchObject({ ok: false, error: expect.stringMatching(/declined/), usage });
    expect(readCompletion("g", completion({ choices: [{ finish_reason: "length", message: { content: "{" } }] }))).toMatchObject({ ok: false, error: expect.stringMatching(/cut off/) });
    expect(readCompletion("g", completion({ choices: [{ finish_reason: "content_filter", message: { content: "" } }] }))).toMatchObject({ ok: false, error: expect.stringMatching(/filter/) });
  });

  it("reads a batch output line, and reports a failed request", () => {
    const ok = readOpenAIBatchLine(JSON.stringify({ custom_id: "g-1", response: { status_code: 200, body: completion() }, error: null }));
    expect(ok).toMatchObject({ id: "g-1", ok: true, text: '{"a":1}' });
    const bad = readOpenAIBatchLine(JSON.stringify({ custom_id: "g-2", response: { status_code: 400, body: { error: { message: "image too large" } } }, error: null }));
    expect(bad).toEqual({ id: "g-2", ok: false, error: "API error 400: image too large", usage: null });
    const expired = readOpenAIBatchLine(JSON.stringify({ custom_id: "g-3", response: null, error: { code: "batch_expired", message: "not done in time" } }));
    expect(expired).toEqual({ id: "g-3", ok: false, error: "API error: batch_expired: not done in time", usage: null });
  });
});

describe("DeepSeek", () => {
  const body = deepseekBody(job, { ...settings, effort: null, maxTokens: 8192 });

  it("asks for JSON mode and puts the required shape in the instructions, since DeepSeek takes no schema", () => {
    expect(body.response_format).toEqual({ type: "json_object" });
    const system = body.messages[0].content as string;
    expect(system).toContain("RULES");
    expect(system).toContain(JSON.stringify(GRADE_SCHEMA));
    // The shape goes before the scheme, so it is part of the start every request shares.
    expect(system.indexOf(JSON.stringify(GRADE_SCHEMA))).toBeLessThan(system.indexOf('"number": "2.1"'));
    expect(body.max_tokens).toBe(8192);
  });

  it("sends the pages the OpenAI way", () => {
    const content = body.messages[1].content as unknown[];
    expect(content[1]).toEqual({ type: "image_url", image_url: { url: "data:image/jpeg;base64,IMG1", detail: "high" } });
  });

  it("reads DeepSeek's cache-hit count", () => {
    const r = readCompletion("g", {
      choices: [{ finish_reason: "stop", message: { content: '{"a":1}' } }],
      usage: { prompt_tokens: 1000, completion_tokens: 10, prompt_cache_hit_tokens: 600, prompt_cache_miss_tokens: 400 },
    });
    expect(r).toMatchObject({ ok: true, usage: { input: 400, cacheRead: 600, output: 10 } });
  });
});

describe("the providers", () => {
  it("are Anthropic (the default, batch at half price), OpenAI (batch at half price) and DeepSeek (one at a time)", () => {
    expect(PROVIDERS.map((p) => p.name)).toEqual(["anthropic", "openai", "deepseek"]);
    expect(providerFor("anthropic")).toMatchObject({ batchDiscount: 0.5, defaultModel: "claude-opus-5-6", keyEnv: "ANTHROPIC_API_KEY" });
    expect(providerFor("openai")).toMatchObject({ batchDiscount: 0.5, defaultModel: null, keyEnv: "OPENAI_API_KEY" });
    expect(providerFor("deepseek")).toMatchObject({ batchDiscount: null, defaultModel: null, keyEnv: "DEEPSEEK_API_KEY" });
  });

  it("refuses a provider it does not know, naming the ones it does", () => {
    expect(() => providerFor("gemini")).toThrow(/anthropic, openai, deepseek/);
  });
});

describe("graderChange: when a test may move to another provider or model", () => {
  const was = { provider: "anthropic", model: "claude-opus-5-6" };
  const calm = { anyGraded: false, pending: false, freshAll: false };

  it("allows anything while no sheet is graded and nothing is running", () => {
    expect(graderChange(was, was, calm)).toBeNull();
    expect(graderChange(was, { provider: "openai", model: "m-1" }, calm)).toBeNull();
  });

  it("refuses while a batch is still running at the old provider", () => {
    expect(graderChange(was, { provider: "openai", model: "m-1" }, { ...calm, pending: true })).toMatch(/still running/);
  });

  it("refuses once sheets are graded, so one class is never marked by two models, unless the whole test is graded again", () => {
    expect(graderChange(was, { provider: "anthropic", model: "claude-sonnet-5-6" }, { ...calm, anyGraded: true })).toMatch(/--fresh/);
    expect(graderChange(was, { provider: "openai", model: "m-1" }, { ...calm, anyGraded: true, freshAll: true })).toBeNull();
  });
});

describe("graded in a session (no API)", () => {
  const s = { anyGraded: true, pending: false, freshAll: false };

  it("is a grader of its own that can never send anything", async () => {
    const p = providerFor("session");
    expect(p.batchDiscount).toBeNull();
    expect(p.submit).toBeUndefined();
    await expect(p.send(job, settings)).rejects.toThrow(/no API/);
  });

  it("is not offered as an API provider", () => {
    expect(PROVIDERS.map((p) => p.name)).not.toContain("session");
  });

  it("does not mix with an API grader in one test", () => {
    expect(graderChange({ provider: "session", model: "in session" }, { provider: "anthropic", model: "m" }, s)).toMatch(/graded by session/);
    expect(graderChange({ provider: "anthropic", model: "m" }, { provider: "session", model: "in session" }, s)).toMatch(/graded by anthropic/);
  });

  it("may take over the later rounds of an API-graded test when asked to join, but not while a batch runs, and never the other way round", () => {
    const api = { provider: "anthropic", model: "m" };
    const inSession = { provider: "session", model: "in session" };
    expect(graderChange(api, inSession, { ...s, join: true })).toBeNull();
    expect(graderChange(api, inSession, { ...s, join: true, pending: true })).toMatch(/still running/);
    expect(graderChange(inSession, api, { ...s, join: true })).toMatch(/graded by session/);
  });
});
