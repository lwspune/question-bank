/** The one AI call V+ makes (0403, lib/plus/tutorAi.ts). The network is stubbed: nothing here is ever sent. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { askTutor } from "@/lib/plus/tutorAi";

const sent = vi.fn();
const answer = (body: object, status = 200) => sent.mockResolvedValue(new Response(JSON.stringify(body), { status }));
const input = { moment: "how" as const, system: "sys", text: "Replies left after this one: 2", photo: null, figure: null };
const good = { model: "claude-opus-5-6", stop_reason: "end_turn", content: [{ type: "thinking" }, { type: "text", text: "{}" }], usage: { input_tokens: 100, output_tokens: 20 } };

beforeEach(() => {
  vi.stubGlobal("fetch", sent);
  vi.stubEnv("ANTHROPIC_API_KEY", "test-key");
  vi.stubEnv("V_PLUS_FAKE_AI", "");
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  sent.mockReset();
});

describe("askTutor", () => {
  it("returns the text and what it cost, past the thinking block", async () => {
    answer(good);
    expect(await askTutor(input)).toEqual({ text: "{}", error: null, model: "claude-opus-5-6", tokensIn: 100, tokensOut: 20 });
  });

  it("sends the figure and the photo before the words, and asks for the agreed shape", async () => {
    answer(good);
    await askTutor({ ...input, photo: { base64: "QUJD", mediaType: "image/jpeg" }, figure: "https://x.test/f.png" });
    const body = JSON.parse(sent.mock.calls[0][1].body);
    expect(body.messages[0].content.map((c: { type: string }) => c.type)).toEqual(["text", "image", "text", "image", "text"]);
    expect(body.messages[0].content.at(-1).text).toBe(input.text);
    expect(body.output_config.format.type).toBe("json_schema");
    expect(body).not.toHaveProperty("temperature");
  });

  it("gives no text, and still counts the money, when the reply was cut short or declined", async () => {
    for (const stop_reason of ["refusal", "max_tokens", "schema_enforcement_failed"]) {
      answer({ ...good, stop_reason });
      expect(await askTutor(input)).toMatchObject({ text: null, error: `stopped: ${stop_reason}`, tokensIn: 100, tokensOut: 20 });
    }
  });

  it("never throws: an error, a lost connection, no key", async () => {
    answer({ error: "busy" }, 529);
    expect((await askTutor(input)).error).toContain("529");
    sent.mockRejectedValue(new Error("offline"));
    expect((await askTutor(input)).error).toBe("offline");
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    sent.mockClear();
    expect((await askTutor(input)).text).toBeNull();
    expect(sent).not.toHaveBeenCalled();
  });

  it("has made-up replies for a developer's machine, and never in production", async () => {
    vi.stubEnv("V_PLUS_FAKE_AI", "1");
    expect((await askTutor(input)).model).toBe("fake");
    expect(sent).not.toHaveBeenCalled();
    vi.stubEnv("NODE_ENV", "production");
    answer(good);
    expect((await askTutor(input)).model).toBe("claude-opus-5-6");
  });
});
