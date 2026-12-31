/**
 * GET /api/chat/recent: the list behind V's "A different question" (0400, lib/chat/onScreen). What is under
 * test is who gets a list and what is in it; the read itself is chat-my-questions.integration.test.ts.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  user: null as { id: string } | null,
  settings: { aiEnabled: true, explainEnabled: true, knowsScreen: true },
  load: vi.fn(),
}));
vi.mock("@/lib/auth", () => ({ getSessionUser: async () => h.user }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: () => ({}) }));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseAnonClient: () => ({}), createSupabaseServerClient: () => ({}) }));
vi.mock("@/lib/chat/settingsAdmin", () => ({ readChatSettings: async () => h.settings }));
vi.mock("@/lib/chat/myQuestionsServer", () => ({ loadRecentQuestions: h.load }));

import { GET } from "@/app/api/chat/recent/route";

const ROW = { id: "11111111-1111-4111-8111-111111111111", snippet: "If \\(x", stem: "If x = 2", where: "Maths", outcome: "wrong", chose: "B", at: "2026-12-31T10:00:00Z" };
const read = async () => {
  const res = await GET();
  return { body: (await res.json()) as { questions: Record<string, unknown>[] }, cache: res.headers.get("Cache-Control") };
};

beforeEach(() => {
  h.user = { id: "u1" };
  h.settings = { aiEnabled: true, explainEnabled: true, knowsScreen: true };
  h.load.mockReset().mockResolvedValue([ROW]);
});

describe("GET /api/chat/recent", () => {
  it("gives the student their questions with the maths written out, never cached", async () => {
    const { body, cache } = await read();
    expect(body.questions).toEqual([{ id: ROW.id, stem: "If x = 2", outcome: "wrong", chose: "B", at: ROW.at }]);
    expect(cache).toMatch(/no-store/);
  });

  it("gives a visitor nothing, and reads nothing", async () => {
    h.user = null;
    expect((await read()).body.questions).toEqual([]);
    expect(h.load).not.toHaveBeenCalled();
  });

  it("gives nothing with the switch off", async () => {
    h.settings.knowsScreen = false;
    expect((await read()).body.questions).toEqual([]);
    expect(h.load).not.toHaveBeenCalled();
  });

  it("a failed read is an empty list, so the window asks them to type it", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    h.load.mockRejectedValue(new Error("down"));
    expect((await read()).body.questions).toEqual([]);
  });
});
