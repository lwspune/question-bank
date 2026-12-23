/**
 * "How did you get it?" on the card through the real route (2026-12-23):
 * POST /api/activity/practice returns `moment` of kind ask_how on a wrong bank
 * pick when the switch is on and nothing else took the line, writes its shown
 * row (once per question per student, ever), and never shows it twice.
 *
 * Same harness as same-mistake-route.integration.test.ts: the real route
 * against the TEST project as a real signed-in student, with only the session
 * lookup substituted. V's settings are substituted too, so the test never
 * changes the shared chat_settings row other tests read.
 */
import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { NextRequest } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";
import { DEFAULT_CHAT_SETTINGS, type ChatSettings } from "@/lib/chat/settings";

const session = vi.hoisted(() => ({
  user: null as { id: string; email: string } | null,
  client: null as unknown,
  settings: null as unknown,
}));
vi.mock("@/lib/auth", () => ({ getSessionUser: async () => session.user }));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient: () => session.client }));
vi.mock("@/lib/chat/settingsAdmin", () => ({ readChatSettings: async () => session.settings }));

import { POST } from "@/app/api/activity/practice/route";
import { askHowShownKey } from "@/lib/questions/teachingMoment";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const STAMP = testRunId();
const EMAIL = `ask_how_${STAMP}@test.local`;
const PASSWORD = `Pw-${STAMP}-askhow`;

const ON: ChatSettings = { ...DEFAULT_CHAT_SETTINGS, aiEnabled: true, explainEnabled: true, askFirst: true, askHowCard: true };

type Q = { id: string; right: string; wrong: string };

function momentIn(json: Record<string, unknown> | null): { kind?: string } | undefined {
  return json?.moment as { kind?: string } | undefined;
}

async function post(body: unknown): Promise<{ status: number; json: Record<string, unknown> | null }> {
  const res = await POST(
    new NextRequest("http://localhost:3000/api/activity/practice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  return { status: res.status, json: res.status === 200 ? ((await res.json()) as Record<string, unknown>) : null };
}

function tap(id: string, label: string, surface = "bank") {
  return post({ questionIds: [id], surface, picks: { [id]: label }, celebrate: true });
}

describe.skipIf(!HAS_ENV)("POST /api/activity/practice: How did you get it? on the card", () => {
  let admin: SupabaseClient;
  let userId = "";
  const qs: Q[] = [];

  async function clearHistory(): Promise<void> {
    const { error } = await admin.from("user_activity").delete().eq("user_id", userId);
    if (error) throw new Error(error.message);
  }

  async function shownRows(questionId: string): Promise<number> {
    const { count, error } = await admin
      .from("user_activity")
      .select("id", { count: "exact", head: true })
      .eq("dedupe_key", askHowShownKey(userId, questionId));
    if (error) throw new Error(error.message);
    return count ?? 0;
  }

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

    const created = await admin.auth.admin.createUser({ email: EMAIL, password: PASSWORD, email_confirm: true });
    if (created.error) throw new Error(created.error.message);
    userId = created.data.user!.id;

    const client = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    await mustSignIn("ask how student", client, { email: EMAIL, password: PASSWORD });
    session.user = { id: userId, email: EMAIL };
    session.client = client;

    // The test project is small, so questions may share a subtopic: tests that need the line clear
    // the student's history first, so no three misses can make the stuck offer take it.
    const { data, error } = await admin
      .from("questions")
      .select("id, options(label, is_correct)")
      .eq("visibility", "PUBLIC")
      .eq("question_format", "mcq")
      .is("cancelled_note", null)
      .like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`)
      .limit(400);
    if (error) throw new Error(error.message);
    for (const q of (data ?? []) as { id: string; options: { label: string; is_correct: boolean }[] }[]) {
      const keyed = q.options.filter((o) => o.is_correct);
      const other = q.options.find((o) => !o.is_correct);
      if (q.options.length !== 4 || keyed.length !== 1 || !other) continue;
      qs.push({ id: q.id, right: keyed[0].label, wrong: other.label });
      if (qs.length === 6) break;
    }
    if (qs.length < 6) throw new Error("test DB has fewer than 6 gradable PUBLIC MCQs");
  });

  afterAll(async () => {
    if (!admin || !userId) return;
    await admin.from("user_activity").delete().eq("user_id", userId);
    await admin.from("rate_limits").delete().eq("bucket", `practice:user:${userId}`);
    await admin.auth.admin.deleteUser(userId);
  });

  it("says nothing with the switch off", async () => {
    session.settings = { ...ON, askHowCard: false };
    const r = await tap(qs[0].id, qs[0].wrong);
    expect(momentIn(r.json)?.kind).not.toBe("ask_how");
    expect(await shownRows(qs[0].id)).toBe(0);
  });

  it("says nothing with ask-first off, even with its own switch on", async () => {
    session.settings = { ...ON, askFirst: false };
    const r = await tap(qs[1].id, qs[1].wrong);
    expect(momentIn(r.json)?.kind).not.toBe("ask_how");
  });

  it("asks on a first wrong pick, and records that it was shown", async () => {
    session.settings = ON;
    await clearHistory();
    const r = await tap(qs[2].id, qs[2].wrong);
    expect(r.status).toBe(200);
    expect(r.json?.moment).toEqual({ kind: "ask_how", questionId: qs[2].id, chose: qs[2].wrong });
    expect(await shownRows(qs[2].id)).toBe(1);
  });

  it("gives the line to Same mistake again on a second miss", async () => {
    session.settings = ON;
    const r = await tap(qs[2].id, qs[2].wrong);
    expect(momentIn(r.json)?.kind).toBe("same_mistake");
  });

  it("never asks twice on one question", async () => {
    session.settings = ON;
    await clearHistory();
    const { error } = await admin.from("user_activity").insert({
      user_id: userId,
      kind: "surface_viewed",
      metadata: { surface: "teaching_moment", moment: "ask_how", action: "shown", questionId: qs[3].id },
      dedupe_key: askHowShownKey(userId, qs[3].id),
    });
    if (error) throw new Error(error.message);
    const r = await tap(qs[3].id, qs[3].wrong);
    expect(momentIn(r.json)?.kind).not.toBe("ask_how");
  });

  it("says nothing on a right answer or on the board", async () => {
    session.settings = ON;
    expect(momentIn((await tap(qs[4].id, qs[4].right)).json)?.kind).not.toBe("ask_how");
    expect(momentIn((await tap(qs[5].id, qs[5].wrong, "board")).json)?.kind).not.toBe("ask_how");
    expect(await shownRows(qs[5].id)).toBe(0);
  });
});
