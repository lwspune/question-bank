/**
 * POST /api/chat/typed: V takes a typed question, stores it with personal
 * details masked, and answers it.
 *   2026-10-09: always the owner's fixed reply.
 *   2026-10-15: an AI answer when /dashboard/chat switches it on, under a
 *   per-person hourly limit and a site-wide daily cap (migration 0158); the
 *   fixed reply otherwise. The AI call (askV) is faked here: no request
 *   leaves the machine. Runs against the TEST database.
 */
import { describe, it, expect, afterAll, beforeAll, vi } from "vitest";
import { NextRequest } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { TYPED_QUESTION_REPLY } from "@/lib/chat/typed";
import { ABUSE_REPLY } from "@/lib/chat/abuse";
import { ANON_ASKED_COOKIE, ANON_FREE_COOKIE, ANON_FREE_REPLIES_MAX, SIGN_IN_TO_ASK_REPLY } from "@/lib/chat/anonLimit";
import { testRunId } from "./helpers/runId";

const askV = vi.fn();
// Photo questions (0364): the photo read is faked too, so no image leaves the machine.
const readQuestionPhoto = vi.fn();
vi.mock("@/lib/chat/anthropic", async (orig) => ({
  ...(await orig<typeof import("@/lib/chat/anthropic")>()),
  askV: (...args: unknown[]) => askV(...args),
  readQuestionPhoto: (...args: unknown[]) => readQuestionPhoto(...args),
}));

// Signed-in tests set these (2026-11-07, V's hourly limit by pass); everyone else stays signed out.
let sessionUser: { id: string } | null = null;
vi.mock("@/lib/auth", async (orig) => ({
  ...(await orig<typeof import("@/lib/auth")>()),
  getSessionUser: async () => {
    if (sessionUser) return sessionUser;
    throw new Error("outside a request scope");
  },
}));
// Signed in, the route reads the student's own rows with their login, which needs a request's cookies.
// Here it gets a service-role client on the TEST project instead (photo questions, 2026-12-21).
vi.mock("@/lib/supabase/server", async (orig) => ({
  ...(await orig<typeof import("@/lib/supabase/server")>()),
  createSupabaseServerClient: () =>
    createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } }),
}));
let grants: { scope: string }[] = [];
vi.mock("@/lib/entitlements/query", async (orig) => ({
  ...(await orig<typeof import("@/lib/entitlements/query")>()),
  loadEntitlements: async (_db: unknown, userId: string) =>
    grants.map((g, i) => ({
      id: `g${i}`,
      userId,
      scope: g.scope,
      source: "razorpay",
      status: "active",
      grantedAt: "2026-10-01T00:00:00Z",
      expiresAt: "2099-01-01T00:00:00Z",
      providerRef: null,
      note: null,
      grantedBy: null,
    })),
}));

const RUN = testRunId();
const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

function post(body: unknown, ip = `typed-${RUN}-${Math.random().toString(36).slice(2, 8)}`): NextRequest {
  return new NextRequest("http://localhost:3000/api/chat/typed", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });
}

describe.skipIf(!HAS_ENV)("/api/chat/typed", () => {
  let admin: SupabaseClient;
  let saved: Record<string, unknown> | null = null;
  let askedId = "";
  let siblingId = "";

  async function setSettings(s: {
    ai_enabled: boolean;
    per_person_per_hour: number;
    ai_answers_per_day: number;
    premium_per_person_per_hour?: number;
    explain_enabled?: boolean;
    plan_enabled?: boolean;
    progress_enabled?: boolean;
    try_first?: boolean;
    ask_first?: boolean;
    remember_slip?: boolean;
    photo_enabled?: boolean;
    ask_how_card?: boolean;
    feature_previews?: boolean;
    step_by_step?: boolean;
    basics_check?: boolean;
    knows_screen?: boolean;
    study_lesson?: boolean;
  }) {
    // Explanations (0168) and plans (0170) off unless a test turns them on, so one test's switch cannot leak into the next.
    // The Premium limit may not sit below the free one (0226): 50 unless a test sets it.
    const premium = s.premium_per_person_per_hour ?? Math.max(50, s.per_person_per_hour);
    const { error } = await admin
      .from("chat_settings")
      .update({ explain_enabled: false, plan_enabled: false, progress_enabled: true, try_first: false, ask_first: false, remember_slip: false, photo_enabled: false, ask_how_card: false, feature_previews: false, step_by_step: false, basics_check: false, knows_screen: false, study_lesson: false, ...s, premium_per_person_per_hour: premium })
      .eq("id", true);
    if (error) throw new Error(error.message);
  }

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    const { data } = await admin
      .from("chat_settings")
      .select("ai_enabled, explain_enabled, plan_enabled, progress_enabled, try_first, ask_first, remember_slip, photo_enabled, ask_how_card, step_by_step, basics_check, knows_screen, study_lesson, per_person_per_hour, premium_per_person_per_hour, ai_answers_per_day")
      .eq("id", true)
      .single();
    saved = data;
    // A PUBLIC single-answer question whose subtopic has another one, for the explanation tests.
    const { data: rows } = await admin
      .from("questions")
      .select("id, subtopic_id")
      .eq("visibility", "PUBLIC")
      .eq("question_format", "mcq")
      .is("set_id", null)
      .not("subtopic_id", "is", null)
      .limit(500);
    const bySubtopic = new Map<string, string[]>();
    for (const r of (rows ?? []) as { id: string; subtopic_id: string }[]) {
      bySubtopic.set(r.subtopic_id, [...(bySubtopic.get(r.subtopic_id) ?? []), r.id]);
    }
    const pair = [...bySubtopic.values()].find((ids) => ids.length >= 2);
    if (!pair) throw new Error("test DB has no subtopic with two PUBLIC questions (npm run testdb:seed)");
    [askedId, siblingId] = pair;
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("chat_interactions").delete().like("message", `route-${RUN}%`);
    if (saved) await admin.from("chat_settings").update(saved).eq("id", true);
  });

  async function rowFor(prefix: string) {
    const { data } = await admin
      .from("chat_interactions")
      .select("message, reply, reply_source, tokens_in, tokens_out")
      .like("message", `${prefix}%`);
    return data;
  }

  it("refuses an empty question and one over 500 characters", async () => {
    const { POST } = await import("@/app/api/chat/typed/route");
    expect((await POST(post({ message: "   " }))).status).toBe(400);
    expect((await POST(post({ message: "x".repeat(501) }))).status).toBe(400);
  });

  it("with the AI off: stores the question masked and gives the fixed reply", async () => {
    await setSettings({ ai_enabled: false, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockClear();
    const { POST } = await import("@/app/api/chat/typed/route");
    const res = await POST(post({ message: `route-${RUN}-off call me on 9876543210` }));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, reply: TYPED_QUESTION_REPLY, links: [], source: "fallback" });
    expect(askV).not.toHaveBeenCalled();
    expect(await rowFor(`route-${RUN}-off`)).toEqual([
      {
        message: `route-${RUN}-off call me on [phone]`,
        reply: TYPED_QUESTION_REPLY,
        reply_source: "fallback",
        tokens_in: null,
        tokens_out: null,
      },
    ]);
  });

  it("with the AI on: answers, links only the pages V was given, and records the cost", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({
      ok: true,
      reply: "The pass is at /pricing. Not at /made-up/page.",
      tokensIn: 1200,
      tokensOut: 80,
    });
    const { POST } = await import("@/app/api/chat/typed/route");
    const res = await POST(post({ message: `route-${RUN}-ai I wanna buy premium, mail me a@b.com` }));
    expect(await res.json()).toMatchObject({
      ok: true,
      reply: "The pass is at /pricing. Not at /made-up/page.",
      links: ["/pricing"],
    });
    // The model never sees the email address.
    expect(askV.mock.calls[0][0].message).toBe(`route-${RUN}-ai I wanna buy premium, mail me [email]`);
    expect(await rowFor(`route-${RUN}-ai`)).toEqual([
      {
        message: `route-${RUN}-ai I wanna buy premium, mail me [email]`,
        reply: "The pass is at /pricing. Not at /made-up/page.",
        reply_source: "ai",
        tokens_in: 1200,
        tokens_out: 80,
      },
    ]);
  });

  it("falls back to the fixed reply when the AI call fails", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({ ok: false, error: "overloaded" });
    const { POST } = await import("@/app/api/chat/typed/route");
    const res = await POST(post({ message: `route-${RUN}-fail atoms` }));
    expect((await res.json()).reply).toBe(TYPED_QUESTION_REPLY);
    expect((await rowFor(`route-${RUN}-fail`))?.[0]?.reply_source).toBe("fallback");
  });

  it("keeps the tokens of an AI answer that failed part-way, and gives the fixed reply", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({
      ok: false,
      error: "Anthropic API 529",
      tokensIn: 80,
      tokensOut: 10,
      cacheReadTokens: 0,
      cacheWriteTokens: 2800,
      cacheWrite1hTokens: 2800,
    });
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { POST } = await import("@/app/api/chat/typed/route");
    const res = await POST(post({ message: `route-${RUN}-partial atoms` }));
    spy.mockRestore();
    expect(await res.json()).toMatchObject({ reply: TYPED_QUESTION_REPLY, source: "fallback" });
    const { data } = await admin
      .from("chat_interactions")
      .select("reply_source, tokens_in, tokens_out, cache_read_tokens, cache_write_tokens, cache_write_1h_tokens")
      .like("message", `route-${RUN}-partial%`);
    expect(data).toEqual([
      {
        reply_source: "ai_failed",
        tokens_in: 80,
        tokens_out: 10,
        cache_read_tokens: 0,
        cache_write_tokens: 2800,
        cache_write_1h_tokens: 2800,
      },
    ]);
  });

  it("gives the fixed reply once the site's AI answers for the day are used up", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 0 });
    askV.mockReset();
    const { POST } = await import("@/app/api/chat/typed/route");
    const res = await POST(post({ message: `route-${RUN}-cap hello` }));
    expect((await res.json()).reply).toBe(TYPED_QUESTION_REPLY);
    expect(askV).not.toHaveBeenCalled();
  });

  it("answers abuse with one calm line and then nothing, never calling the AI or using a visitor's question (owner, 2026-10-20)", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    const { POST } = await import("@/app/api/chat/typed/route");
    const conversationId = randomUUID();
    const first = await POST(post({ message: `route-${RUN}-abuse1 GAND MAARA`, conversationId }));
    expect(await first.json()).toMatchObject({ ok: true, reply: ABUSE_REPLY, links: [], source: "fallback" });
    expect(first.headers.get("set-cookie") ?? "").not.toContain(`${ANON_ASKED_COOKIE}=`);
    const second = await POST(post({ message: `route-${RUN}-abuse2 chutiya`, conversationId }));
    expect(await second.json()).toMatchObject({ ok: true, reply: null, silent: true });
    expect(askV).not.toHaveBeenCalled();
    const { data } = await admin
      .from("chat_interactions")
      .select("message, reply, reply_source")
      .eq("conversation_id", conversationId)
      .order("created_at");
    expect(data).toEqual([
      { message: `route-${RUN}-abuse1 GAND MAARA`, reply: ABUSE_REPLY, reply_source: "fallback" },
      { message: `route-${RUN}-abuse2 chutiya`, reply: null, reply_source: null },
    ]);
  });

  it("answers a signed-out visitor's first question, tells V it is their only one, and marks the browser", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({ ok: true, reply: "Atoms is at /mock.", tokensIn: 10, tokensOut: 5 });
    const { POST } = await import("@/app/api/chat/typed/route");
    const res = await POST(post({ message: `route-${RUN}-anon1 atoms pyq` }));
    expect(await res.json()).toMatchObject({ ok: true, source: "ai", signInToContinue: true });
    expect(res.headers.get("set-cookie")).toContain(`${ANON_ASKED_COOKIE}=1`);
    expect(askV.mock.calls[0][0].systemTail).toMatch(/one answer/i);
  });

  it("asks a signed-out visitor to sign in for a second question, without calling the AI, and keeps the question", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    const { POST } = await import("@/app/api/chat/typed/route");
    const req = post({ message: `route-${RUN}-anon2 and nuclei?` });
    req.headers.set("cookie", `${ANON_ASKED_COOKIE}=1`);
    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({
      ok: true,
      reply: SIGN_IN_TO_ASK_REPLY,
      source: "fallback",
      signInRequired: true,
    });
    expect(askV).not.toHaveBeenCalled();
    expect(await rowFor(`route-${RUN}-anon2`)).toEqual([
      {
        message: `route-${RUN}-anon2 and nuclei?`,
        reply: SIGN_IN_TO_ASK_REPLY,
        reply_source: "fallback",
        tokens_in: null,
        tokens_out: null,
      },
    ]);
  });

  // 2026-10-18: a visitor's one question went on "Hii". A reply that only asks back is free.
  it("lets a signed-out visitor keep their question when V only asks back, and counts it", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({ ok: true, reply: "Hi! Which exam are you studying for?", tokensIn: 10, tokensOut: 5 });
    const { POST } = await import("@/app/api/chat/typed/route");
    const req = post({ message: `route-${RUN}-anonfree Hii` });
    req.headers.set("cookie", `${ANON_FREE_COOKIE}=1`);
    const res = await POST(req);
    const body = await res.json();
    expect(body).toMatchObject({ ok: true, source: "ai" });
    expect(body.signInToContinue).toBeUndefined();
    const cookies = res.headers.get("set-cookie") ?? "";
    expect(cookies).toContain(`${ANON_FREE_COOKIE}=2`);
    expect(cookies).not.toContain(`${ANON_ASKED_COOKIE}=`);
  });

  it("uses the signed-out question once the free replies are spent, even on a question back", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({ ok: true, reply: "Which exam are you studying for?", tokensIn: 10, tokensOut: 5 });
    const { POST } = await import("@/app/api/chat/typed/route");
    const req = post({ message: `route-${RUN}-anonspent hmm` });
    req.headers.set("cookie", `${ANON_FREE_COOKIE}=${ANON_FREE_REPLIES_MAX}`);
    const res = await POST(req);
    expect(await res.json()).toMatchObject({ signInToContinue: true });
    expect(res.headers.get("set-cookie")).toContain(`${ANON_ASKED_COOKIE}=1`);
  });

  // 2026-10-18 (migration 0167): what V searched is kept with the reply.
  it("stores the tool calls V made with its reply", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    const calls = [{ name: "find_chapters", input: { query: "rotational dynamics" }, result: "No chapter matched." }];
    askV.mockResolvedValue({ ok: true, reply: "Not found, try /browse.", tokensIn: 10, tokensOut: 5, toolCalls: calls });
    const { POST } = await import("@/app/api/chat/typed/route");
    await POST(post({ message: `route-${RUN}-tools rotational dynamics` }));
    const { data } = await admin.from("chat_interactions").select("tool_calls").like("message", `route-${RUN}-tools%`);
    expect(data).toEqual([{ tool_calls: calls }]);
  });

  it("sends the same fixed instructions whatever the page, so the cache can hit, and stores cache use", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({
      ok: true,
      reply: "See /mock.",
      tokensIn: 40,
      tokensOut: 5,
      cacheReadTokens: 2800,
      cacheWriteTokens: 1200,
      cacheWrite1hTokens: 1200,
    });
    const { POST } = await import("@/app/api/chat/typed/route");
    // Two chapter pages, so the page carries a chapter line too (2026-10-19), and neither path is a nav fact.
    const pageA = "/questions/cbse-12/physics/atoms";
    const pageB = "/board/mh-hsc-12/chemistry/solid-state";
    // A tag per attempt: the retry found the first attempt's row and failed on two (2026-11-27).
    const tag = `route-${RUN}-${Date.now()}`;
    await POST(post({ message: `${tag}-cache1 atoms`, pagePath: pageA }));
    await POST(post({ message: `${tag}-cache2 nuclei`, pagePath: pageB }));
    const [systemA, systemB] = [askV.mock.calls[0][0].system as string, askV.mock.calls[1][0].system as string];
    expect(systemA).not.toContain(pageA);
    expect(systemB).not.toContain(pageB);
    // The live data (bank size, free limits, the passes on sale) is read per question, and a neighbouring
    // test file can change it between the two calls in the shared test database: 177 -> 178 questions,
    // then a free limit 5 -> 2 (2026-10-19), then plans.integration's test pass on sale (2026-11-27). The
    // page is what must not change the prompt.
    const withoutLiveData = (s: string) =>
      s.replace(/PASSES ON SALE\n[\s\S]*?\n\nWHERE THINGS ARE/, "PASSES ON SALE\n\nWHERE THINGS ARE").replace(/\d+/g, "N");
    expect(withoutLiveData(systemA)).toContain("PASSES ON SALE\n\nWHERE THINGS ARE");
    expect(withoutLiveData(systemA)).toBe(withoutLiveData(systemB));
    expect(askV.mock.calls[0][0].systemTail).not.toBe(askV.mock.calls[1][0].systemTail);
    const { data } = await admin
      .from("chat_interactions")
      .select("cache_read_tokens, cache_write_tokens, cache_write_1h_tokens")
      .like("message", `${tag}-cache1%`);
    expect(data).toEqual([{ cache_read_tokens: 2800, cache_write_tokens: 1200, cache_write_1h_tokens: 1200 }]);
  });

  // "Ask V about this question" (2026-10-19, migration 0168).
  describe("with explanations switched on", () => {
    const ok = { ok: true, tokensIn: 1, tokensOut: 1, cacheReadTokens: 0, cacheWriteTokens: 0 } as const;

    // 2026-10-20: a practice rep written into the notes, read from the notes by page and position.
    it("tells V the notes practice question the student tapped, read from the notes themselves", async () => {
      await setSettings({ ai_enabled: true, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      askV.mockResolvedValue({ ...ok, reply: "Want a hint or the full solution?" });
      const { POST } = await import("@/app/api/chat/typed/route");
      const pagePath = "/notes/mht-cet-chemistry/halogen-derivatives/cethal-classification-and-properties";
      await POST(
        post({
          message: `route-${RUN}-notes1 explain`,
          pagePath,
          question: { notes: { concept: "cethal-classes-of-halides", item: "practice", index: 0 } },
        })
      );
      const tail = (askV.mock.calls[0][0] as { systemTail: string }).systemTail;
      expect(tail).toMatch(/practice question in the notes/);
      expect(tail).toContain("ANSWER:");
      expect(tail).not.toMatch(/stored/i);
      // A notes item on a page it is not on, or with explanations off, tells V nothing.
      await POST(post({ message: `route-${RUN}-notes2 explain`, pagePath: "/browse", question: { notes: { concept: "cethal-classes-of-halides", item: "self" } } }));
      expect((askV.mock.calls[1][0] as { systemTail: string }).systemTail).not.toMatch(/practice question in the notes/);
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      await POST(post({ message: `route-${RUN}-notes3 explain`, pagePath, question: { notes: { concept: "cethal-classes-of-halides", item: "practice", index: 0 } } }));
      expect((askV.mock.calls[2][0] as { systemTail: string }).systemTail).not.toMatch(/practice question in the notes/);
      // 2026-11-19: a notes question sent from ANOTHER notes page (tapped on one, typed on the next) is not
      // on it. It is neither given to V nor stored, so V's memory does not name a question it cannot read.
      await setSettings({ ai_enabled: true, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      await POST(
        post({
          message: `route-${RUN}-notes4 explain`,
          pagePath: "/notes/cds-english/vocabulary/cdsen-syn-method",
          question: { notes: { concept: "cethal-classes-of-halides", item: "practice", index: 0 } },
        })
      );
      expect((askV.mock.calls[3][0] as { systemTail: string }).systemTail).not.toMatch(/practice question in the notes/);
      // 2026-10-23 (migration 0181): the tap stores which notes question it was, so V's memory can label it.
      const stored = await admin
        .from("chat_interactions")
        .select("message, asked_notes_item")
        .in("message", [`route-${RUN}-notes1 explain`, `route-${RUN}-notes2 explain`, `route-${RUN}-notes4 explain`]);
      expect(Object.fromEntries((stored.data ?? []).map((r) => [r.message, r.asked_notes_item]))).toEqual({
        [`route-${RUN}-notes1 explain`]: "cethal-classes-of-halides#0",
        [`route-${RUN}-notes2 explain`]: null,
        [`route-${RUN}-notes4 explain`]: null,
      });
    });

    it("gives V the question tools and names the tapped question and the pick", async () => {
      await setSettings({ ai_enabled: true, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      askV.mockResolvedValue({ ...ok, reply: "Want a hint or the full solution?" });
      const { POST } = await import("@/app/api/chat/typed/route");
      await POST(post({ message: `route-${RUN}-ask1 explain`, question: { id: askedId, chose: "b" } }));
      const call = askV.mock.calls[0][0] as { tools: { name: string }[]; systemTail: string; system: string };
      expect(call.tools.map((t) => t.name)).toEqual([
        "find_chapters",
        "find_paper",
        "my_progress",
        "exam_strategy",
        "exam_dates",
        "recent_questions",
        "save_question",
        // 2026-11-08: a language asked for every reply is saved (migration 0232).
        "set_language",
        "send_feedback", "show_diagram",
        "get_question",
        "explain_question",
        "similar_question",
        "find_question",
        // 2026-10-23: a slip in our solution reaches the team's report queue (migration 0183).
        "report_solution_issue",
        // 2026-11-16: how many questions of the past paper on the page were repeated.
        "paper_repeats",
        // V_SPEC.md step 2 (2026-10-22): concepts, under the same switch.
        "explain_concept",
        // 2026-11-21: "teach me vectors" maps a whole chapter from its notes, same switch.
        "chapter_overview",
        // 2026-12-07: "imp questions of electrochemistry" shows the Top 10 card, same switch.
        "top_questions",
      ]);
      expect(call.systemTail).toContain(`The student tapped Ask V on question ${askedId}. They picked (B).`);
      expect(call.system).toContain("explain_question");
      expect(call.system).toContain("explain_concept");
    });

    it("refuses a signed-out visitor an explanation, giving nothing away", async () => {
      await setSettings({ ai_enabled: true, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      let toolSaid = "";
      askV.mockImplementation(async (input: { tools: { name: string; run: (i: unknown) => Promise<string> }[] }) => {
        toolSaid = await input.tools.find((t) => t.name === "explain_question")!.run({ question_id: askedId });
        return { ...ok, reply: "Please sign in." };
      });
      const { POST } = await import("@/app/api/chat/typed/route");
      await POST(post({ message: `route-${RUN}-ask2 full solution`, question: { id: askedId } }));
      expect(toolSaid).toMatch(/signed out/i);
      expect(toolSaid).not.toContain("Correct answer");
    });

    it("hands the chat window the similar question V offered, never the one asked about", async () => {
      await setSettings({ ai_enabled: true, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      askV.mockImplementation(async (input: { tools: { name: string; run: (i: unknown) => Promise<string> }[] }) => {
        await input.tools.find((t) => t.name === "similar_question")!.run({ question_id: askedId });
        return { ...ok, reply: "Try this one below." };
      });
      const { POST } = await import("@/app/api/chat/typed/route");
      const res = await POST(post({ message: `route-${RUN}-ask3 similar`, question: { id: askedId } }));
      const json = (await res.json()) as { similarQuestionId?: string };
      expect(json.similarQuestionId).toBeTruthy();
      expect(json.similarQuestionId).not.toBe(askedId);
    });
  });

  // The card inside V and the switch the Ask V buttons read (2026-10-19). Kept in this file: both
  // change chat_settings, and two files doing that at once in the shared test DB would race.
  describe("the question card and the feature switch", () => {
    const get = (url: string) => new NextRequest(`http://localhost:3000${url}`);

    it("tells the cards whether explanations are on, needing the AI on too", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const req = () => get("/api/chat/features");
      await setSettings({ ai_enabled: true, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: true, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
      await setSettings({ ai_enabled: false, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
    });

    // 2026-10-20: the week plan's switch. Its button was replaced by "How's my progress" on 2026-10-27; typed plans still read it.
    it("tells the window whether the week plan is on, needing the AI on too", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const req = () => get("/api/chat/features");
      await setSettings({ ai_enabled: true, plan_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: true, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
      await setSettings({ ai_enabled: false, plan_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
    });

    // 2026-10-27 (migration 0191): "How's my progress" makes no AI call, so it needs only its own switch.
    it("tells the window whether the progress card is on, with or without the AI", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const req = () => get("/api/chat/features");
      await setSettings({ ai_enabled: false, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
      await setSettings({ ai_enabled: true, progress_enabled: false, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: false, progress: false, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
    });

    // 2026-12-15 (migration 0353): "Try it first" before an Ask V explanation, which leads to explanations, so it needs both.
    it("tells the window whether the try-first offer is on, needing the AI and explanations on too", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const req = () => get("/api/chat/features");
      await setSettings({ ai_enabled: true, explain_enabled: true, try_first: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: true, plan: false, progress: true, tryFirst: true, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
      await setSettings({ ai_enabled: true, explain_enabled: false, try_first: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
      await setSettings({ ai_enabled: false, explain_enabled: true, try_first: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
    });

    it("tells the window whether the ask-first question is on, needing the AI and explanations on too", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const req = () => get("/api/chat/features");
      await setSettings({ ai_enabled: true, explain_enabled: true, ask_first: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: true, plan: false, progress: true, tryFirst: false, askFirst: true, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
      await setSettings({ ai_enabled: true, explain_enabled: false, ask_first: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
      await setSettings({ ai_enabled: false, explain_enabled: true, ask_first: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
    });

    it("tells the window whether V reminds of a slip, needing the AI, explanations and the ask-first question on too", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const req = () => get("/api/chat/features");
      await setSettings({ ai_enabled: true, explain_enabled: true, ask_first: true, remember_slip: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: true, plan: false, progress: true, tryFirst: false, askFirst: true, rememberSlip: true, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
      await setSettings({ ai_enabled: true, explain_enabled: true, ask_first: false, remember_slip: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: true, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
      await setSettings({ ai_enabled: false, explain_enabled: true, ask_first: true, remember_slip: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(await (await GET(req())).json()).toEqual({ explain: false, plan: false, progress: true, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false });
    });

    // 2026-12-26: the card's "How did you get it?" box sends to V, so it needs the AI and explanations on,
    // and the card switch (chat_settings.ask_how_card); not the window's own ask-first question.
    it("tells the cards whether the ask box is on, needing the AI and explanations on too", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const req = () => get("/api/chat/features");
      await setSettings({ ai_enabled: true, explain_enabled: true, ask_how_card: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(((await (await GET(req())).json()) as { askBox?: boolean }).askBox).toBe(true);
      await setSettings({ ai_enabled: true, explain_enabled: false, ask_how_card: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(((await (await GET(req())).json()) as { askBox?: boolean }).askBox).toBe(false);
      await setSettings({ ai_enabled: false, explain_enabled: true, ask_how_card: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(((await (await GET(req())).json()) as { askBox?: boolean }).askBox).toBe(false);
    });

    // 2026-12-30 (migration 0398): the basics check stands on the ask-first question and Step by step.
    it("tells the window whether the basics check is on, needing ask-first and step by step too", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const on = { ai_enabled: true, explain_enabled: true, ask_first: true, step_by_step: true, basics_check: true, per_person_per_hour: 15, ai_answers_per_day: 300 };
      const read = async () => ((await (await GET(get("/api/chat/features"))).json()) as { basicsCheck: boolean }).basicsCheck;
      await setSettings(on);
      expect(await read()).toBe(true);
      await setSettings({ ...on, ask_first: false });
      expect(await read()).toBe(false);
      await setSettings({ ...on, step_by_step: false });
      expect(await read()).toBe(false);
    });

    // 2026-12-31 (migration 0400): knowing the screen leads to an explanation, so it needs the AI and explanations on.
    it("tells the window whether V knows the screen, needing the AI and explanations on too", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const on = { ai_enabled: true, explain_enabled: true, knows_screen: true, per_person_per_hour: 15, ai_answers_per_day: 300 };
      const read = async () => ((await (await GET(get("/api/chat/features"))).json()) as { screen: boolean }).screen;
      await setSettings(on);
      expect(await read()).toBe(true);
      await setSettings({ ...on, explain_enabled: false });
      expect(await read()).toBe(false);
      await setSettings({ ...on, knows_screen: false });
      expect(await read()).toBe(false);
    });

    // 2026-12-26 (migration 0383): the five later feature previews wait for their own switch; no AI call, so nothing else.
    it("tells the pages whether the feature previews are on, from their own switch alone", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const req = () => get("/api/chat/features");
      await setSettings({ ai_enabled: false, feature_previews: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(((await (await GET(req())).json()) as { previews?: boolean }).previews).toBe(true);
      await setSettings({ ai_enabled: true, feature_previews: false, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(((await (await GET(req())).json()) as { previews?: boolean }).previews).toBe(false);
    });

    // 2026-12-21 (migration 0364): photo questions lead to explanations, so they need the AI and explanations on.
    it("tells the window whether photo questions are on, needing the AI and explanations on too", async () => {
      const { GET } = await import("@/app/api/chat/features/route");
      const req = () => get("/api/chat/features");
      await setSettings({ ai_enabled: true, explain_enabled: true, photo_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(((await (await GET(req())).json()) as { photo: boolean }).photo).toBe(true);
      await setSettings({ ai_enabled: true, explain_enabled: false, photo_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(((await (await GET(req())).json()) as { photo: boolean }).photo).toBe(false);
      await setSettings({ ai_enabled: false, explain_enabled: true, photo_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect(((await (await GET(req())).json()) as { photo: boolean }).photo).toBe(false);
    });

    // 2026-10-19, live: the deployed route kept answering {explain:false} after the switch was saved,
    // while /api/chat/question (which reads its request) saw it on. A GET that ignores its request can
    // be built as static, and its database read cached, so this one opts out of both explicitly.
    it("reads the switch on every request in a production build, never from a build-time copy", async () => {
      const mod = await import("@/app/api/chat/features/route");
      expect(mod.dynamic).toBe("force-dynamic");
      expect(mod.revalidate).toBe(0);
      expect(mod.fetchCache).toBe("force-no-store");
      expect(mod.GET.length).toBe(1);
    });

    it("serves a card without its answer while explanations are on, and nothing while off", async () => {
      const { GET } = await import("@/app/api/chat/question/route");
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      expect((await GET(get(`/api/chat/question?id=${askedId}`))).status).toBe(404);
      await setSettings({ ai_enabled: true, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      const res = await GET(get(`/api/chat/question?id=${askedId}`));
      expect(res.status).toBe(200);
      const body = (await res.json()) as { question: { id: string; options: unknown[] } };
      expect(body.question.id).toBe(askedId);
      expect(body.question.options.length).toBeGreaterThan(0);
      expect(JSON.stringify(body)).not.toMatch(/isCorrect|is_correct|solution/);
      expect((await GET(get("/api/chat/question?id=nope"))).status).toBe(404);
    });

    it("checks a pick only for a signed-in student", async () => {
      const { POST } = await import("@/app/api/chat/question/route");
      await setSettings({ ai_enabled: true, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      const res = await POST(
        new NextRequest("http://localhost:3000/api/chat/question", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: askedId, chose: "A" }),
        })
      );
      expect(res.status).toBe(401);
    });
  });

  // V remembers the slip (0355): a Slip line never reaches the student, and a signed-out visitor's is never kept.
  it("takes V's hidden Slip line off the reply, and keeps nothing for a signed-out visitor", async () => {
    await setSettings({ ai_enabled: true, explain_enabled: true, ask_first: true, remember_slip: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({ ok: true, reply: "1. Height = l cos θ.\n\nAnswer: (B)\nSlip: you used sin where cos goes.", tokensIn: 1, tokensOut: 1, cacheReadTokens: 0, cacheWriteTokens: 0 });
    const { POST } = await import("@/app/api/chat/typed/route");
    const res = await POST(post({ message: `route-${RUN}-slip I used sin 60`, question: { id: askedId, chose: "A", working: true } }));
    expect(((await res.json()) as { reply: string }).reply).toBe("1. Height = l cos θ.\n\nAnswer: (B)");
    // Signed out: V is not asked for a Slip line at all.
    expect(askV.mock.calls[0][0].turnNote).not.toMatch(/Slip:/);
    expect((await rowFor(`route-${RUN}-slip`))?.[0]?.reply).toBe("1. Height = l cos θ.\n\nAnswer: (B)");
    const { count } = await admin.from("v_slips").select("user_id", { count: "exact", head: true }).eq("question_id", askedId);
    expect(count).toBe(0);
  });

  it("with explanations off, ignores a tapped question and offers no question tools", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({ ok: true, reply: "See /notes.", tokensIn: 1, tokensOut: 1, cacheReadTokens: 0, cacheWriteTokens: 0 });
    const { POST } = await import("@/app/api/chat/typed/route");
    await POST(post({ message: `route-${RUN}-ask4 explain`, question: { id: askedId } }));
    const call = askV.mock.calls[0][0] as { tools: { name: string }[]; systemTail: string };
    expect(call.tools.map((t) => t.name)).toEqual(["find_chapters", "find_paper", "my_progress", "exam_strategy", "exam_dates", "recent_questions", "save_question", "set_language", "send_feedback", "show_diagram"]);
    expect(call.systemTail).not.toContain("tapped Ask V");
  });

  it("gives V the my_progress tool, which reads nothing for a signed-out visitor", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({ ok: true, reply: "Sign in first.", tokensIn: 1, tokensOut: 1, cacheReadTokens: 0, cacheWriteTokens: 0 });
    const { POST } = await import("@/app/api/chat/typed/route");
    await POST(post({ message: `route-${RUN}-prog how am I doing` }));
    const tools = askV.mock.calls[0][0].tools as { name: string; run: (i: unknown) => Promise<string> }[];
    expect(tools.map((t) => t.name)).toEqual(["find_chapters", "find_paper", "my_progress", "exam_strategy", "exam_dates", "recent_questions", "save_question", "set_language", "send_feedback", "show_diagram"]);
    const tool = (name: string) => tools.find((t) => t.name === name)!;
    expect(await tool("my_progress").run({})).toMatch(/signed out/i);
    // 2026-10-20: the student's recent questions and saves, which a signed-out visitor does not have.
    expect(await tool("recent_questions").run({})).toMatch(/signed out/i);
    expect(await tool("save_question").run({ question_id: askedId })).toMatch(/signed out/i);
  });

  // 2026-10-19 study-partner Phase 3: the plan tools are always offered (the tool list is cached), and read nothing signed out.
  it("asks a signed-out visitor to sign in for a week plan, and shows no plan card", async () => {
    await setSettings({ ai_enabled: true, plan_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    let said = "";
    askV.mockImplementation(async (input: { tools: { name: string; run: (i: unknown) => Promise<string> }[] }) => {
      expect(input.tools.map((t) => t.name)).toEqual(["find_chapters", "find_paper", "my_progress", "exam_strategy", "exam_dates", "recent_questions", "save_question", "plan_week", "my_plan", "set_language", "send_feedback", "show_diagram"]);
      said = await input.tools.find((t) => t.name === "plan_week")!.run({ exam: "NDA" });
      return { ok: true, reply: "Sign in first.", tokensIn: 1, tokensOut: 1, cacheReadTokens: 0, cacheWriteTokens: 0, toolCalls: [] };
    });
    const { POST } = await import("@/app/api/chat/typed/route");
    const res = await POST(post({ message: `route-${RUN}-plan plan my week` }));
    expect(said).toMatch(/sign in/i);
    expect(((await res.json()) as { planShown?: boolean }).planShown).toBeUndefined();
  });

  it("holds one person to the hourly limit set on the dashboard", async () => {
    await setSettings({ ai_enabled: false, per_person_per_hour: 2, ai_answers_per_day: 300 });
    const { POST } = await import("@/app/api/chat/typed/route");
    const ip = `typed-${RUN}-limit`;
    expect((await POST(post({ message: `route-${RUN}-lim 1` }, ip))).status).toBe(200);
    expect((await POST(post({ message: `route-${RUN}-lim 2` }, ip))).status).toBe(200);
    expect((await POST(post({ message: `route-${RUN}-lim 3` }, ip))).status).toBe(429);
  });

  describe("the hourly limit by pass (0226, 2026-11-07)", () => {
    type Limited = { error?: string; hourlyLimit?: { line: string; limit: number; offer: boolean } };
    afterAll(() => {
      sessionUser = null;
      grants = [];
    });

    async function sendAs(user: string | null, scopes: string[], n: number, tag: string) {
      sessionUser = user ? { id: user } : null;
      grants = scopes.map((scope) => ({ scope }));
      const { POST } = await import("@/app/api/chat/typed/route");
      const ip = `typed-${RUN}-${tag}`;
      const out: { status: number; body: Limited }[] = [];
      for (let i = 1; i <= n; i++) {
        const res = await POST(post({ message: `route-${RUN}-${tag} ${i}`, pagePath: "/browse" }, ip));
        out.push({ status: res.status, body: (await res.json()) as Limited });
      }
      return out;
    }

    it("stops a signed-out visitor with the wait line, no offer, and keeps the stopped message", async () => {
      await setSettings({ ai_enabled: false, per_person_per_hour: 2, premium_per_person_per_hour: 3, ai_answers_per_day: 300 });
      const out = await sendAs(null, [], 3, "hl-anon");
      expect(out.map((o) => o.status)).toEqual([200, 200, 429]);
      expect(out[2].body.hourlyLimit).toMatchObject({ limit: 2, offer: false });
      expect(out[2].body.hourlyLimit?.line).toMatch(/^You've asked 2 questions this hour\. You can ask again in \d+ minutes?\.$/);
      const { data } = await admin.from("chat_interactions").select("event_type, reply, page_path").eq("message", `route-${RUN}-hl-anon 3`);
      expect(data).toEqual([{ event_type: "hourly_limit", reply: null, page_path: "/browse" }]);
    });

    it("offers a pass to a signed-in free student at the free limit", async () => {
      await setSettings({ ai_enabled: false, per_person_per_hour: 2, premium_per_person_per_hour: 3, ai_answers_per_day: 300 });
      const out = await sendAs(randomUUID(), [], 3, "hl-free");
      expect(out.map((o) => o.status)).toEqual([200, 200, 429]);
      expect(out[2].body.hourlyLimit).toMatchObject({ limit: 2, offer: true });
      expect(out[2].body.hourlyLimit).not.toHaveProperty("fromPass");
    });

    // 2026-12-22 (owner): V is a reason to buy the Practice Pass, so it lifts the limit as Premium does.
    it("lets a Practice Pass holder past the free limit up to the pass limit, with no offer", async () => {
      await setSettings({ ai_enabled: false, per_person_per_hour: 2, premium_per_person_per_hour: 3, ai_answers_per_day: 300 });
      const out = await sendAs(randomUUID(), ["practice"], 4, "hl-practice");
      expect(out.map((o) => o.status)).toEqual([200, 200, 200, 429]);
      expect(out[3].body.hourlyLimit).toMatchObject({ limit: 3, offer: false });
    });

    it("lets a Premium Pass holder past the free limit up to the Premium one", async () => {
      await setSettings({ ai_enabled: false, per_person_per_hour: 2, premium_per_person_per_hour: 3, ai_answers_per_day: 300 });
      const out = await sendAs(randomUUID(), ["mocks"], 4, "hl-premium");
      expect(out.map((o) => o.status)).toEqual([200, 200, 200, 429]);
      expect(out[3].body.hourlyLimit).toMatchObject({ limit: 3, offer: false });
    });
  });
it("keeps the conversation: stores its id and page, returns the row id, and gives V the earlier exchange", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValueOnce({ ok: true, reply: "NEET papers are on /mock.", tokensIn: 10, tokensOut: 5 });
    askV.mockResolvedValueOnce({ ok: true, reply: "Which class?", tokensIn: 10, tokensOut: 5 });
    const { POST } = await import("@/app/api/chat/typed/route");
    const conversationId = randomUUID();

    const first = await (
      await POST(post({ message: `route-${RUN}-conv NEET PYQ`, conversationId, pagePath: "/browse?exam=neet" }))
    ).json();
    expect(first).toMatchObject({ ok: true, source: "ai", links: ["/mock"] });
    expect(typeof first.id).toBe("string");

    await POST(post({ message: `route-${RUN}-conv other chapter of phy`, conversationId, pagePath: "/mock" }));
    expect(askV.mock.calls[1][0].history).toEqual([
      { role: "user", content: `route-${RUN}-conv NEET PYQ` },
      { role: "assistant", content: "NEET papers are on /mock." },
    ]);
    expect(askV.mock.calls[1][0].systemTail).toContain("The student is on the page /mock");

    const { data } = await admin
      .from("chat_interactions")
      .select("conversation_id, page_path, reply_links")
      .like("message", `route-${RUN}-conv NEET%`);
    expect(data).toEqual([{ conversation_id: conversationId, page_path: "/browse", reply_links: ["/mock"] }]);
  });

  // 2026-10-21 (owner): V apologised for answers about ANOTHER question. V now remembers only the current
  // session (an hour with no messages ends one), each message names its question, and a student can reply
  // to an earlier message.
  describe("sessions, question labels and replies (0174)", () => {
    const ASKED = "33333333-3333-4333-8333-333333333333";

    async function seed(conversationId: string, message: string, minutesAgo: number, extra: Record<string, unknown> = {}) {
      const { data, error } = await admin
        .from("chat_interactions")
        .insert({
          event_type: "typed_question",
          message,
          reply: `reply to ${message}`,
          reply_source: "ai",
          conversation_id: conversationId,
          created_at: new Date(Date.now() - minutesAgo * 60_000).toISOString(),
          ...extra,
        })
        .select("id")
        .single();
      if (error) throw new Error(error.message);
      return data.id as string;
    }

    it("remembers only the current session, each message labelled with its question, and stores the question", async () => {
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "ok", tokensIn: 1, tokensOut: 1 });
      const conversationId = randomUUID();
      await seed(conversationId, `route-${RUN}-ses old`, 150);
      await seed(conversationId, `route-${RUN}-ses recent`, 20, { asked_question_id: ASKED });
      const { POST } = await import("@/app/api/chat/typed/route");
      await POST(post({ message: `route-${RUN}-ses now`, conversationId, question: { id: ASKED } }));
      expect(askV.mock.calls[0][0].history).toEqual([
        { role: "user", content: `[About question ${ASKED}]\nroute-${RUN}-ses recent` },
        { role: "assistant", content: `reply to route-${RUN}-ses recent` },
      ]);
      const { data } = await admin
        .from("chat_interactions")
        .select("asked_question_id")
        .eq("message", `route-${RUN}-ses now`);
      // Explanations are off here, so the tapped question is dropped and nothing is labelled.
      expect(data).toEqual([{ asked_question_id: null }]);
    });

    it("remembers nothing once the session has been quiet for over an hour", async () => {
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "ok", tokensIn: 1, tokensOut: 1 });
      const conversationId = randomUUID();
      await seed(conversationId, `route-${RUN}-quiet a`, 70);
      const { POST } = await import("@/app/api/chat/typed/route");
      await POST(post({ message: `route-${RUN}-quiet b`, conversationId }));
      expect(askV.mock.calls[0][0].history).toEqual([]);
    });

    it("stores the tapped question while explanations are on", async () => {
      await setSettings({ ai_enabled: true, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "ok", tokensIn: 1, tokensOut: 1 });
      const { POST } = await import("@/app/api/chat/typed/route");
      await POST(post({ message: `route-${RUN}-lbl tap`, conversationId: randomUUID(), question: { id: askedId } }));
      const { data } = await admin.from("chat_interactions").select("asked_question_id").eq("message", `route-${RUN}-lbl tap`);
      expect(data).toEqual([{ asked_question_id: askedId }]);
    });

    it("tells V which earlier exchange a reply is about, and stores the link", async () => {
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "ok", tokensIn: 1, tokensOut: 1 });
      const conversationId = randomUUID();
      const target = await seed(conversationId, `route-${RUN}-rep first`, 30, { asked_question_id: ASKED });
      await seed(conversationId, `route-${RUN}-rep second`, 20);
      await seed(conversationId, `route-${RUN}-rep third`, 10);
      const { POST } = await import("@/app/api/chat/typed/route");
      await POST(post({ message: `route-${RUN}-rep why`, conversationId, replyTo: target }));
      const sent = askV.mock.calls[0][0].message as string;
      expect(sent).toContain(`replying to an earlier exchange about question ${ASKED}`);
      expect(sent).toContain(`reply to route-${RUN}-rep first`);
      expect(sent.endsWith(`route-${RUN}-rep why`)).toBe(true);
      const { data } = await admin.from("chat_interactions").select("message, reply_to_id").eq("message", `route-${RUN}-rep why`);
      expect(data).toEqual([{ message: `route-${RUN}-rep why`, reply_to_id: target }]);
    });

    // 2027-01-01: a chapter typed under "Sure. Which one?" reached V as two bare words, and got links.
    it("tells V when a typed message answers which chapter to teach, and stores the message as typed", async () => {
      const on = { ai_enabled: true, explain_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 };
      await setSettings(on);
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "ok", tokensIn: 1, tokensOut: 1 });
      const { POST } = await import("@/app/api/chat/typed/route");
      const send = (name: string, extra: Record<string, unknown>) => POST(post({ message: `route-${RUN}-pick ${name}`, conversationId: randomUUID(), ...extra }));
      await send("vectors", { teachPick: true });
      await send("plain", {});
      await send("junk", { teachPick: "yes" });
      await setSettings({ ...on, explain_enabled: false });
      await send("off", { teachPick: true });
      const sent = askV.mock.calls.map((c) => c[0].message as string);
      expect(sent).toHaveLength(4);
      expect(sent[0]).toContain("chapter_overview");
      expect(sent[0].endsWith(`route-${RUN}-pick vectors`)).toBe(true);
      for (const other of sent.slice(1)) expect(other).not.toContain("Which one?");
      const { data } = await admin.from("chat_interactions").select("message").eq("message", `route-${RUN}-pick vectors`);
      expect(data).toHaveLength(1);
    });

    it("tells V what a Study with V lesson shows, while lessons are on (2027-01-01)", async () => {
      const on = { ai_enabled: true, explain_enabled: true, step_by_step: true, study_lesson: true, per_person_per_hour: 50, ai_answers_per_day: 300 };
      await setSettings(on);
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "ok", tokensIn: 1, tokensOut: 1 });
      const { POST } = await import("@/app/api/chat/typed/route");
      const send = (name: string, extra: Record<string, unknown>) => POST(post({ message: `route-${RUN}-lesson ${name}`, conversationId: randomUUID(), ...extra }));
      sessionUser = { id: randomUUID() };
      try {
        await send("idea", { lesson: { ideas: ["measures/median-of-grouped-data"] } });
        await send("start", { lesson: { ideas: [], unanswered: true } });
        await send("junk", { lesson: "say hi" });
        await setSettings({ ...on, study_lesson: false });
        await send("off", { lesson: { ideas: ["measures/median-of-grouped-data"] } });
      } finally {
        sessionUser = null;
      }
      const sent = askV.mock.calls.map((c) => c[0].message as string);
      expect(sent).toHaveLength(4);
      expect(sent[0]).toMatch(/Study with V lesson.*median of grouped data/i);
      expect(sent[1]).toContain("not answered the question on their screen yet");
      expect(sent[2]).not.toContain("Study with V lesson");
      expect(sent[3]).not.toContain("Study with V lesson");
    });

    it("tells V only the step a Reply on one step is about, and stores the step (step chips, 0259)", async () => {
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "ok", tokensIn: 1, tokensOut: 1 });
      const conversationId = randomUUID();
      const target = await seed(conversationId, `route-${RUN}-step first`, 10, {
        reply: "You picked (B).\n1. Group the terms.\n2. Add 9 and 4 to both sides.\n\nAnswer: (A)",
      });
      const { POST } = await import("@/app/api/chat/typed/route");
      await POST(post({ message: `route-${RUN}-step why`, conversationId, replyTo: target, replyStep: 2 }));
      // A step that is not in the reply, or not a step number at all, falls back to the whole exchange.
      await POST(post({ message: `route-${RUN}-step far`, conversationId, replyTo: target, replyStep: 7 }));
      await POST(post({ message: `route-${RUN}-step bad`, conversationId, replyTo: target, replyStep: "2" }));
      const [one, far, bad] = askV.mock.calls.map((c) => c[0].message as string);
      expect(one).toContain("step 2 of 2");
      expect(one).toContain("Add 9 and 4 to both sides.");
      expect(one).not.toContain("Group the terms.");
      expect(far).toContain("replying to an earlier exchange");
      expect(bad).toContain("replying to an earlier exchange");
      const { data } = await admin
        .from("chat_interactions")
        .select("message, reply_to_step")
        .in("message", [`route-${RUN}-step why`, `route-${RUN}-step far`, `route-${RUN}-step bad`])
        .order("created_at");
      expect(data).toEqual([
        { message: `route-${RUN}-step why`, reply_to_step: 2 },
        { message: `route-${RUN}-step far`, reply_to_step: null },
        { message: `route-${RUN}-step bad`, reply_to_step: null },
      ]);
    });

    it("ignores a reply to a message from another conversation or an earlier session", async () => {
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "ok", tokensIn: 1, tokensOut: 1 });
      const conversationId = randomUUID();
      const elsewhere = await seed(randomUUID(), `route-${RUN}-xrep other`, 5);
      const stale = await seed(conversationId, `route-${RUN}-xrep stale`, 200);
      await seed(conversationId, `route-${RUN}-xrep recent`, 5);
      const { POST } = await import("@/app/api/chat/typed/route");
      await POST(post({ message: `route-${RUN}-xrep a`, conversationId, replyTo: elsewhere }));
      await POST(post({ message: `route-${RUN}-xrep b`, conversationId, replyTo: stale }));
      for (const call of askV.mock.calls) expect(call[0].message).not.toContain("replying to an earlier exchange");
      const { data } = await admin
        .from("chat_interactions")
        .select("reply_to_id")
        .in("message", [`route-${RUN}-xrep a`, `route-${RUN}-xrep b`]);
      expect(data).toEqual([{ reply_to_id: null }, { reply_to_id: null }]);
    });
  });

  it("ignores a conversation id that is not a uuid, and a page that is not a site path", async () => {
    await setSettings({ ai_enabled: false, per_person_per_hour: 15, ai_answers_per_day: 300 });
    const { POST } = await import("@/app/api/chat/typed/route");
    const res = await POST(post({ message: `route-${RUN}-bad hi`, conversationId: "x", pagePath: "https://evil.example" }));
    expect(res.status).toBe(200);
    const { data } = await admin
      .from("chat_interactions")
      .select("conversation_id, page_path")
      .like("message", `route-${RUN}-bad%`);
    expect(data).toEqual([{ conversation_id: null, page_path: null }]);
  });

  it("takes a thumbs up or down only on an AI reply in the right conversation", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV.mockResolvedValue({ ok: true, reply: "Hi!", tokensIn: 1, tokensOut: 1 });
    const { POST } = await import("@/app/api/chat/typed/route");
    const { POST: FEEDBACK } = await import("@/app/api/chat/feedback/route");
    const conversationId = randomUUID();
    const { id } = await (await POST(post({ message: `route-${RUN}-fb hi`, conversationId }))).json();

    const fb = (body: unknown) =>
      FEEDBACK(
        new NextRequest("http://localhost:3000/api/chat/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-forwarded-for": `fb-${RUN}` },
          body: JSON.stringify(body),
        })
      );
    expect((await fb({ id, conversationId: randomUUID(), value: 1 })).status).toBe(404);
    expect((await fb({ id, conversationId, value: 2 })).status).toBe(400);
    expect((await fb({ id, conversationId, value: -1 })).status).toBe(200);
    const { data } = await admin.from("chat_interactions").select("feedback").eq("id", id).single();
    expect(data).toEqual({ feedback: -1 });
    expect((await fb({ id, conversationId, value: null })).status).toBe(200);
  });

  // 2026-10-23: "Did you understand?" Yes / No under V's explanations (migration 0182).
  it("says which replies are explanations, and keeps the student's Yes or No on their own reply", async () => {
    await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
    askV.mockReset();
    askV
      .mockResolvedValueOnce({ ok: true, reply: "Step 1 ...", tokensIn: 1, tokensOut: 1, toolCalls: [{ name: "explain_concept", input: { topic: "x" } }] })
      .mockResolvedValueOnce({ ok: true, reply: "Atoms: /notes", tokensIn: 1, tokensOut: 1, toolCalls: [{ name: "find_chapters", input: { query: "atoms" } }] });
    const { POST } = await import("@/app/api/chat/typed/route");
    const { POST: UNDERSTOOD } = await import("@/app/api/chat/understood/route");
    const conversationId = randomUUID();
    const explained = await (await POST(post({ message: `route-${RUN}-und explain`, conversationId }))).json();
    const found = await (await POST(post({ message: `route-${RUN}-und atoms`, conversationId }))).json();
    expect(explained.explained).toBe(true);
    expect(found.explained).toBe(false);

    const und = (body: unknown) =>
      UNDERSTOOD(
        new NextRequest("http://localhost:3000/api/chat/understood", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-forwarded-for": `und-${RUN}` },
          body: JSON.stringify(body),
        })
      );
    expect((await und({ id: explained.id, conversationId: randomUUID(), value: true })).status).toBe(404);
    expect((await und({ id: explained.id, conversationId, value: "yes" })).status).toBe(400);
    expect((await und({ id: explained.id, conversationId, value: false })).status).toBe(200);
    const { data } = await admin.from("chat_interactions").select("understood, understood_at").eq("id", explained.id).single();
    expect(data?.understood).toBe(false);
    expect(data?.understood_at).not.toBeNull();
  });

  it("gives a signed-out visitor no history from the server", async () => {
    const { GET } = await import("@/app/api/chat/history/route");
    expect(await (await GET(new NextRequest("http://localhost:3000/api/chat/history"))).json()).toEqual({ ok: true, conversation: null });
  });

  it("marks a late answer read only for a signed-in student (0160)", async () => {
    const { POST: SEEN } = await import("@/app/api/chat/seen/route");
    const seen = (body: unknown) =>
      SEEN(
        new NextRequest("http://localhost:3000/api/chat/seen", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })
      );
    expect((await seen({ conversationId: "x" })).status).toBe(400);
    expect((await seen({ conversationId: randomUUID() })).status).toBe(401);
  });

  // V reacts to "thanks" and "ok" (owner, 2026-12-12, migration 0350): an emoji on the student's message,
  // no AI call, no text reply. Messages are typed exactly as students do, so rows are found by conversation.
  describe("V's reactions (0350)", () => {
    const conversations: string[] = [];
    const STATEMENT = "Keep going with Rotational Dynamics, and ask me anytime you get stuck.";
    const QUESTION = "It is in NDA and in CDS. Do you mean one of those?";

    function newConversation(): string {
      const id = randomUUID();
      conversations.push(id);
      return id;
    }

    async function seedReply(conversationId: string, reply: string) {
      const { error } = await admin.from("chat_interactions").insert({
        event_type: "typed_question",
        message: `route-${RUN}-react seed`,
        reply,
        reply_source: "ai",
        conversation_id: conversationId,
        created_at: new Date(Date.now() - 60_000).toISOString(),
      });
      if (error) throw new Error(error.message);
    }

    async function rowsOf(conversationId: string) {
      const { data } = await admin
        .from("chat_interactions")
        .select("message, reply, reply_source, v_reaction, tokens_in")
        .eq("conversation_id", conversationId)
        .neq("message", `route-${RUN}-react seed`)
        .order("created_at");
      return data;
    }

    afterAll(async () => {
      if (admin && conversations.length > 0) await admin.from("chat_interactions").delete().in("conversation_id", conversations);
    });

    it("a thanks gets a 🙏 on the message: no AI call, no reply, and a visitor's question is not used up", async () => {
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      const { POST } = await import("@/app/api/chat/typed/route");
      const conversationId = newConversation();
      const res = await POST(post({ message: "Thank you", conversationId }));
      const body = await res.json();
      expect(body).toMatchObject({ ok: true, reply: null, reaction: "thanks" });
      expect(typeof body.id).toBe("string");
      expect(askV).not.toHaveBeenCalled();
      expect(res.headers.get("set-cookie") ?? "").not.toContain(`${ANON_ASKED_COOKIE}=`);
      expect(await rowsOf(conversationId)).toEqual([
        { message: "Thank you", reply: null, reply_source: null, v_reaction: "thanks", tokens_in: null },
      ]);
    });

    it("an ok after a statement gets a 👍", async () => {
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      const { POST } = await import("@/app/api/chat/typed/route");
      const conversationId = newConversation();
      await seedReply(conversationId, STATEMENT);
      expect(await (await POST(post({ message: "Okay 👍", conversationId }))).json()).toMatchObject({ ok: true, reaction: "like" });
      expect(askV).not.toHaveBeenCalled();
    });

    it("an ok after V asked something is answered by V as usual", async () => {
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "Which one: NDA or CDS?", tokensIn: 10, tokensOut: 5 });
      const { POST } = await import("@/app/api/chat/typed/route");
      const conversationId = newConversation();
      await seedReply(conversationId, QUESTION);
      const body = await (await POST(post({ message: "Ok", conversationId }))).json();
      expect(body).toMatchObject({ ok: true, reply: "Which one: NDA or CDS?" });
      expect(body).not.toHaveProperty("reaction");
      expect(askV).toHaveBeenCalledTimes(1);
      expect(await rowsOf(conversationId)).toEqual([
        { message: "Ok", reply: "Which one: NDA or CDS?", reply_source: "ai", v_reaction: null, tokens_in: 10 },
      ]);
    });

    it("a visitor who has used their question still gets the 🙏, not the sign-in line", async () => {
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      askV.mockReset();
      const { POST } = await import("@/app/api/chat/typed/route");
      const conversationId = newConversation();
      const req = post({ message: "thanks", conversationId });
      req.headers.set("cookie", `${ANON_ASKED_COOKIE}=1`);
      const body = await (await POST(req)).json();
      expect(body).toMatchObject({ ok: true, reaction: "thanks" });
      expect(body).not.toHaveProperty("signInRequired");
    });

    it("an ok sent with a tapped question goes to V: it is about that question", async () => {
      await setSettings({ ai_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300, explain_enabled: true });
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "Here it is.", tokensIn: 1, tokensOut: 1 });
      const { POST } = await import("@/app/api/chat/typed/route");
      const conversationId = newConversation();
      const body = await (await POST(post({ message: "ok", conversationId, question: { id: askedId } }))).json();
      expect(body).not.toHaveProperty("reaction");
      expect(askV).toHaveBeenCalledTimes(1);
    });

    it("the database takes only the two reactions, and only on a typed message with no reply", async () => {
      const conversationId = newConversation();
      const base = { event_type: "typed_question", message: "ok", conversation_id: conversationId };
      expect((await admin.from("chat_interactions").insert({ ...base, v_reaction: "love" })).error).not.toBeNull();
      expect(
        (await admin.from("chat_interactions").insert({ ...base, v_reaction: "like", reply: "x", reply_source: "ai" })).error
      ).not.toBeNull();
      expect(
        (await admin.from("chat_interactions").insert({ ...base, event_type: "hourly_limit", v_reaction: "like" })).error
      ).not.toBeNull();
      expect((await admin.from("chat_interactions").insert({ ...base, v_reaction: "like" })).error).toBeNull();
    });
  });

  // Photo questions (migration 0364, 2026-12-21). Kept in this file: they switch chat_settings too.
  describe("photo questions", () => {
    let photoUser = "";
    let askedText = "";
    const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0x10, 0x4a, 0x46, 0x49, 0x46, 0, 1]);

    function photoPost(bytes: Uint8Array<ArrayBuffer>, type = "image/jpeg"): NextRequest {
      const form = new FormData();
      form.append("photo", new File([bytes], "q.jpg", { type }));
      return new NextRequest("http://localhost:3000/api/chat/photo", { method: "POST", body: form });
    }
    const readOk = (stem: string) => ({
      ok: true,
      text: JSON.stringify({ questions: [{ stem, options: ["One", "Two"], english_stem: stem }], note: "" }),
      tokensIn: 1700,
      tokensOut: 300,
    });
    async function photoRow(id: string) {
      const { data } = await admin
        .from("v_photos")
        .select("user_id, storage_path, photo_deleted_at, tokens_in, matched_question_id, rejected_question_id, similar_question_id, interaction_id")
        .eq("id", id)
        .single();
      return data!;
    }

    beforeAll(async () => {
      const { data, error } = await admin.auth.admin.createUser({ email: `photo-${RUN}@test.local`, password: `Pw-${RUN}-x9`, email_confirm: true });
      if (error) throw new Error(error.message);
      photoUser = data.user.id;
      const { data: q } = await admin.from("questions").select("text").eq("id", askedId).single();
      askedText = (q as { text: string }).text;
    });

    afterAll(async () => {
      sessionUser = null;
      if (!photoUser) return;
      const { data } = await admin.from("v_photos").select("storage_path").eq("user_id", photoUser);
      const paths = ((data ?? []) as { storage_path: string | null }[]).map((r) => r.storage_path).filter((p): p is string => !!p);
      if (paths.length) await admin.storage.from("v-photos").remove(paths);
      await admin.auth.admin.deleteUser(photoUser);
    });

    it("the upload is refused while photos are off, signed out, and for a file that is not a photo", async () => {
      const { POST } = await import("@/app/api/chat/photo/route");
      readQuestionPhoto.mockReset();
      await setSettings({ ai_enabled: true, explain_enabled: true, photo_enabled: false, per_person_per_hour: 15, ai_answers_per_day: 300 });
      sessionUser = { id: photoUser };
      expect((await POST(photoPost(JPEG))).status).toBe(404);
      await setSettings({ ai_enabled: true, explain_enabled: true, photo_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      sessionUser = null;
      expect((await POST(photoPost(JPEG))).status).toBe(401);
      sessionUser = { id: photoUser };
      expect((await POST(photoPost(new TextEncoder().encode("%PDF-1.7 not a photo"), "image/jpeg"))).status).toBe(400);
      expect(readQuestionPhoto).not.toHaveBeenCalled();
    });

    it("keeps a photo with a question and gives the message to send; deletes one with no question at once", async () => {
      await setSettings({ ai_enabled: true, explain_enabled: true, photo_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      sessionUser = { id: photoUser };
      const { POST } = await import("@/app/api/chat/photo/route");
      readQuestionPhoto.mockReset();
      readQuestionPhoto.mockResolvedValue(readOk("Which gas fills party balloons?"));
      const res = await POST(photoPost(JPEG));
      expect(res.status).toBe(200);
      const body = (await res.json()) as { photoId: string; message: string; note: string | null };
      expect(body.message).toBe("Question from my photo:\nWhich gas fills party balloons?\n(a) One\n(b) Two");
      expect(body.note).toBeNull();
      const row = await photoRow(body.photoId);
      expect(row).toMatchObject({ user_id: photoUser, storage_path: `${photoUser}/${body.photoId}.jpg`, photo_deleted_at: null, tokens_in: 1700 });
      const { data: file } = await admin.storage.from("v-photos").download(row.storage_path as string);
      expect(file).not.toBeNull();

      readQuestionPhoto.mockResolvedValue({ ok: true, text: JSON.stringify({ questions: [], note: "a selfie" }), tokensIn: 1600, tokensOut: 20 });
      const none = await POST(photoPost(JPEG));
      expect(none.status).toBe(422);
      expect(((await none.json()) as { error: string }).error).toMatch(/could not find a question/i);
      const { data: rows } = await admin.from("v_photos").select("storage_path, photo_deleted_at").eq("user_id", photoUser).is("storage_path", null);
      expect(rows).toHaveLength(1);
      expect(rows![0].photo_deleted_at).not.toBeNull();
    });

    async function newPhoto(stem: string): Promise<string> {
      const id = randomUUID();
      const { error } = await admin.from("v_photos").insert({
        id,
        user_id: photoUser,
        storage_path: null,
        photo_deleted_at: new Date().toISOString(),
        read: { questions: [{ stem, options: [], englishStem: stem }], note: "" },
      });
      if (error) throw new Error(error.message);
      return id;
    }

    it("tells V the message came from a photo, searches the photo's stem after V's own words, and keeps the match", async () => {
      await setSettings({ ai_enabled: true, explain_enabled: true, photo_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      sessionUser = { id: photoUser };
      const photoId = await newPhoto(askedText);
      askV.mockReset();
      let found = "";
      askV.mockImplementation(async (input: { message: string; tools: { name: string; run: (i: unknown) => Promise<string> }[] }) => {
        expect(input.message).toContain("[The student sent a photo of a question.");
        found = await input.tools.find((t) => t.name === "find_question")!.run({ text: "qqqq zzzz" });
        return { ok: true, reply: "Is this your question?", tokensIn: 1, tokensOut: 1, cacheReadTokens: 0, cacheWriteTokens: 0, toolCalls: [] };
      });
      const { POST } = await import("@/app/api/chat/typed/route");
      const res = await POST(post({ message: `route-${RUN}-photo1 Question from my photo`, photoId }));
      const body = (await res.json()) as { matchQuestionId?: string; photoId?: string };
      // V's own words find nothing; the photo's stem does (the test DB's seed questions look alike, so it may be a twin).
      expect(found, found).not.toMatch(/No question in the bank matched/);
      expect(body.matchQuestionId).toBeTruthy();
      expect(body.photoId).toBe(photoId);
      const row = await photoRow(photoId);
      expect(row.matched_question_id).toBe(body.matchQuestionId);
      expect(row.interaction_id).not.toBeNull();
    });

    it("after Not mine: V is told not to search again, the match is never offered again, and the rejection is kept", async () => {
      await setSettings({ ai_enabled: true, explain_enabled: true, photo_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      sessionUser = { id: photoUser };
      const photoId = await newPhoto(askedText);
      await admin.from("v_photos").update({ matched_question_id: askedId }).eq("id", photoId);
      askV.mockReset();
      let found = "";
      askV.mockImplementation(async (input: { message: string; tools: { name: string; run: (i: unknown) => Promise<string> }[] }) => {
        expect(input.message).toContain("is not the one in their photo");
        found = await input.tools.find((t) => t.name === "find_question")!.run({ text: askedText });
        return { ok: true, reply: "Here is the idea.", tokensIn: 1, tokensOut: 1, cacheReadTokens: 0, cacheWriteTokens: 0, toolCalls: [] };
      });
      const { POST } = await import("@/app/api/chat/typed/route");
      const { NOT_MINE_MESSAGE } = await import("@/lib/chat/photo");
      const body = (await (await POST(post({ message: NOT_MINE_MESSAGE, photoId }))).json()) as { matchQuestionId?: string };
      // Even if V searched anyway, nothing is matched after Not mine.
      expect(found).toMatch(/No question in the bank matched/);
      expect(body.matchQuestionId).toBeUndefined();
      const row = await photoRow(photoId);
      expect(row.rejected_question_id).toBe(askedId);
      expect(row.similar_question_id).not.toBe(askedId);
      await admin.from("chat_interactions").delete().eq("id", row.interaction_id as string);
    });

    it("ignores another student's photo id", async () => {
      await setSettings({ ai_enabled: true, explain_enabled: true, photo_enabled: true, per_person_per_hour: 15, ai_answers_per_day: 300 });
      const photoId = await newPhoto(askedText);
      sessionUser = { id: randomUUID() };
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: "Hi.", tokensIn: 1, tokensOut: 1, cacheReadTokens: 0, cacheWriteTokens: 0 });
      const { POST } = await import("@/app/api/chat/typed/route");
      const body = (await (await POST(post({ message: `route-${RUN}-photo3 which chapter is this from`, photoId }))).json()) as { photoId?: string };
      expect(askV.mock.calls[0][0].message).not.toContain("[The student sent a photo");
      expect(body.photoId).toBeUndefined();
      sessionUser = null;
    });
  });
});
