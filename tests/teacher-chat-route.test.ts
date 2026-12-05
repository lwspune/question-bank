/**
 * /api/teacher/chat (TEACHER_SITE_SPEC.md Phase 3): signed in only, the
 * message reserved in the database BEFORE the model is called (the database
 * holds the daily limit), a failed answer marked failed so it is not counted,
 * and the new paper sent back. The model, the session and the database are
 * mocked here; the limits themselves are tested on the test database
 * (teacher-chat.integration.test.ts) and the tools in teacher-chat-tools.test.ts.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const U = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

const state = vi.hoisted(() => ({
  user: null as { id: string } | null,
  reserve: { ok: true, id: "row-1" } as { ok: true; id: string } | { ok: false; reason: "limit"; limit: number },
  ask: { ok: true } as { ok: boolean },
  finished: [] as { id: string; input: { status: string } }[],
  allowance: { used: 1, limit: 5 },
  asked: [] as unknown[],
}));

vi.mock("@/lib/auth", () => ({ getSessionUser: async () => state.user }));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient: () => ({}) }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: () => ({}) }));
vi.mock("@/lib/teacher/chat/store", () => ({
  reserveChatMessage: async () => state.reserve,
  finishChatMessage: async (_db: unknown, id: string, input: { status: string }) => {
    state.finished.push({ id, input });
  },
  readChatHistory: async () => [{ message: "earlier", reply: "done" }],
  readChatAllowance: async () => state.allowance,
}));
vi.mock("@/lib/teacher/chat/server", () => ({
  serverChatLoaders: () => ({}),
  readExamName: async () => "NDA",
}));
vi.mock("@/lib/teacher/chat/tools", () => ({
  buildTeacherChat: async ({ paper }: { paper: string[] }) => ({
    tools: [],
    paperText: `The paper now has ${paper.length} questions.`,
    result: () => ({
      paper: [...paper, U(50)],
      added: [{ id: U(50), chapter: "Trigonometry", year: 2019, difficulty: "HARD", snippet: "Find x" }],
      removed: 0,
    }),
  }),
}));
vi.mock("@/lib/chat/anthropic", () => ({
  askV: async (input: unknown) => {
    state.asked.push(input);
    return state.ask.ok
      ? { ok: true, reply: "Added 1 question.", tokensIn: 10, tokensOut: 5, cacheReadTokens: 0, cacheWriteTokens: 0, cacheWrite1hTokens: 0, toolCalls: [] }
      : { ok: false, error: "boom", tokensIn: 10, tokensOut: 0, cacheReadTokens: 0, cacheWriteTokens: 0, cacheWrite1hTokens: 0, toolCalls: [] };
  },
}));

function post(body: unknown) {
  return new NextRequest("http://localhost/api/teacher/chat", { method: "POST", body: JSON.stringify(body) });
}

const GOOD = { message: "1 hard trig question", conversationId: U(1), paperIds: [U(2)], examId: U(9) };

describe("/api/teacher/chat", () => {
  beforeEach(() => {
    state.user = { id: U(7) };
    state.reserve = { ok: true, id: "row-1" };
    state.ask = { ok: true };
    state.finished = [];
    state.asked = [];
  });

  it("refuses a signed-out visitor and is never cached", async () => {
    state.user = null;
    const { POST } = await import("@/app/api/teacher/chat/route");
    const res = await POST(post(GOOD));
    expect(res.status).toBe(401);
    expect(res.headers.get("Cache-Control")).toMatch(/no-store/);
  });

  it("refuses an empty message", async () => {
    const { POST } = await import("@/app/api/teacher/chat/route");
    const res = await POST(post({ ...GOOD, message: "  " }));
    expect(res.status).toBe(400);
  });

  it("says the day's limit is used up, without calling the model", async () => {
    state.reserve = { ok: false, reason: "limit", limit: 5 };
    const { POST } = await import("@/app/api/teacher/chat/route");
    const res = await POST(post(GOOD));
    expect(res.status).toBe(429);
    const json = await res.json();
    expect(json).toMatchObject({ allowance: { used: 5, limit: 5 }, offerPlan: true });
    expect(json.error).toMatch(/5 messages/);
    expect(state.asked).toHaveLength(0);
  });

  it("does not offer the plan to a teacher who already has 100 a day", async () => {
    state.reserve = { ok: false, reason: "limit", limit: 100 };
    const { POST } = await import("@/app/api/teacher/chat/route");
    const json = await (await POST(post(GOOD))).json();
    expect(json.offerPlan).toBe(false);
  });

  it("marks a failed answer failed (so it is not counted) and says so", async () => {
    state.ask = { ok: false };
    const { POST } = await import("@/app/api/teacher/chat/route");
    const res = await POST(post(GOOD));
    expect(res.status).toBe(502);
    expect((await res.json()).error).toMatch(/not counted/);
    expect(state.finished).toEqual([{ id: "row-1", input: expect.objectContaining({ status: "failed" }) }]);
  });

  it("answers with the reply, the new paper and what was added, and records the message", async () => {
    const { POST } = await import("@/app/api/teacher/chat/route");
    const res = await POST(post(GOOD));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toMatchObject({
      reply: "Added 1 question.",
      paper: [U(2), U(50)],
      added: [{ id: U(50), chapter: "Trigonometry" }],
      removed: 0,
      allowance: { used: 1, limit: 5 },
    });
    expect(state.finished).toEqual([{ id: "row-1", input: expect.objectContaining({ status: "ok", added: 1, removed: 0 }) }]);
    const asked = state.asked[0] as { history: unknown[]; systemTail: string; message: string };
    expect(asked.message).toBe("1 hard trig question");
    expect(asked.history).toEqual([
      { role: "user", content: "earlier" },
      { role: "assistant", content: "done" },
    ]);
    expect(asked.systemTail).toMatch(/NDA/);
    expect(asked.systemTail).toMatch(/The paper now has 1 questions/);
  });

  it("reads today's allowance for the bar", async () => {
    const { GET } = await import("@/app/api/teacher/chat/route");
    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ allowance: { used: 1, limit: 5 } });
  });
});
