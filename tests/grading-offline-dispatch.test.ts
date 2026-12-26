import { describe, expect, it } from "vitest";
import { schemeJob, type Job, type Raw, type Usage } from "../scripts/grading/offline/api";
import { collectBatch, sendOneByOne } from "../scripts/grading/offline/dispatch";
import type { Provider } from "../scripts/grading/offline/providers";

const usage: Usage = { input: 10, output: 5, cacheRead: 0, cacheWrite1h: 0, cacheWrite5m: 0 };
const schema = { type: "object", properties: { a: { type: "number" } }, required: ["a"], additionalProperties: false };
const job = (id: string): Job => ({ ...schemeJob({ id, rules: "R", pages: [] }), schema });
const settings = { model: "m", effort: null, maxTokens: 100 };

function fake(over: Partial<Provider> = {}): Provider {
  return {
    name: "anthropic",
    label: "Fake",
    keyEnv: "FAKE_KEY",
    defaultModel: "m",
    defaultEffort: null,
    defaultMaxTokens: 100,
    batchDiscount: 0.5,
    writesCache: false,
    send: async (j: Job): Promise<Raw> => ({ id: j.id, ok: true, text: '{"a":1}', usage }),
    ...over,
  };
}

describe("sendOneByOne", () => {
  it("sends one request at a time, in order, and hands back each checked answer as it comes", async () => {
    let inFlight = 0;
    let most = 0;
    const order: string[] = [];
    const p = fake({
      send: async (j) => {
        inFlight++;
        most = Math.max(most, inFlight);
        await new Promise((r) => setTimeout(r, 5));
        inFlight--;
        return { id: j.id, ok: true, text: j.id === "b" ? '{"a":"x"}' : '{"a":1}', usage };
      },
    });
    const got: { id: string; ok: boolean }[] = [];
    await sendOneByOne(p, [job("a"), job("b"), job("c")], settings, async (_j, r) => {
      order.push(r.id);
      got.push({ id: r.id, ok: r.ok });
    });
    expect(most).toBe(1);
    expect(order).toEqual(["a", "b", "c"]);
    // b's answer has the wrong shape: it comes back failed, not crashing the run.
    expect(got).toEqual([
      { id: "a", ok: true },
      { id: "b", ok: false },
      { id: "c", ok: true },
    ]);
  });

  it("turns a request that throws (network, a 400) into a failed answer and goes on", async () => {
    const p = fake({
      send: async (j) => {
        if (j.id === "a") throw new Error("DeepSeek API 400: model does not support images");
        return { id: j.id, ok: true, text: '{"a":1}', usage };
      },
    });
    const got: unknown[] = [];
    await sendOneByOne(p, [job("a"), job("b")], settings, (_j, r) => void got.push(r));
    expect(got[0]).toEqual({ id: "a", ok: false, error: "request failed: DeepSeek API 400: model does not support images", usage: null });
    expect(got[1]).toMatchObject({ id: "b", ok: true });
  });
});

describe("collectBatch", () => {
  const schemaOf = (id: string) => (id === "lost" ? null : schema);

  it("says a batch is still running without waiting, when asked not to wait", async () => {
    const p = fake({ poll: async () => ({ done: false, progress: "1 of 3 done" }) });
    expect(await collectBatch(p, "b1", schemaOf, { wait: false, log: () => {}, pollMs: 0 })).toBe("running");
  });

  it("waits for the batch to end, then checks every answer and skips ones it did not send", async () => {
    let polls = 0;
    const lines: string[] = [];
    const p = fake({
      poll: async () => ({ done: ++polls >= 3, progress: `${polls} polls` }),
      results: async () => [
        { id: "a", ok: true, text: '{"a":2}', usage },
        { id: "b", ok: true, text: "nope", usage },
        { id: "lost", ok: true, text: '{"a":3}', usage },
      ],
    });
    const out = await collectBatch(p, "b1", schemaOf, { wait: true, log: (l) => lines.push(l), pollMs: 0 });
    expect(polls).toBe(3);
    expect(out).not.toBe("running");
    const results = out as Exclude<typeof out, "running">;
    expect(results.map((r) => [r.id, r.ok])).toEqual([
      ["a", true],
      ["b", false],
    ]);
    expect(lines.some((l) => l.includes("polls"))).toBe(true);
  });
});
