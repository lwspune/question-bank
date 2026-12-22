/**
 * Migration 0226: a message V's hourly limit stopped is kept (event_type
 * 'hourly_limit', the message with no reply), and the Premium hourly limit
 * lives in chat_settings, never below the free one.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { recordChatInteraction } from "@/lib/chat/interactionsAdmin";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { testRunId } from "./helpers/runId";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

describe.skipIf(!HAS_ENV)("V's hourly limit (0226)", () => {
  let admin: SupabaseClient;
  const tag = `hourly-test-${testRunId()}`;

  beforeAll(() => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
  });

  afterAll(async () => {
    if (admin) await admin.from("chat_interactions").delete().like("message", `${tag}%`);
  });

  it("keeps a stopped message with its page, and no reply", async () => {
    const id = await recordChatInteraction(admin, {
      eventType: "hourly_limit",
      site: "pyqvault",
      country: null,
      message: `${tag} explain this question`,
      userId: null,
      conversationId: randomUUID(),
      pagePath: "/browse",
    });
    expect(id).not.toBeNull();
    const { data } = await admin
      .from("chat_interactions")
      .select("event_type, message, reply, page_path")
      .like("message", `${tag}%`);
    expect(data).toEqual([
      { event_type: "hourly_limit", message: `${tag} explain this question`, reply: null, page_path: "/browse" },
    ]);
  });

  it("refuses a stopped message without its text, or with a reply", async () => {
    const empty = await admin.from("chat_interactions").insert({ event_type: "hourly_limit" });
    expect(empty.error).not.toBeNull();
    const replied = await admin
      .from("chat_interactions")
      .insert({ event_type: "hourly_limit", message: `${tag} x`, reply: "hi", reply_source: "fallback" });
    expect(replied.error).not.toBeNull();
  });

  it("reads the Premium hourly limit, and refuses one below the free limit", async () => {
    const s = await readChatSettings(admin);
    expect(s.premiumPerPersonPerHour).toBeGreaterThanOrEqual(s.perPersonPerHour);
    const { error } = await admin
      .from("chat_settings")
      .update({ premium_per_person_per_hour: s.perPersonPerHour - 1 })
      .eq("id", true);
    expect(error).not.toBeNull();
  });

  // 0368 (2026-12-22): the pass perks quote V's hourly limits, so free_limits() hands them out to a
  // signed-out reader (the /pricing cache reads as anon), null while V's AI answers are off. Read-only:
  // other files set chat_settings during a run, so it compares only when the row held still.
  it("hands V's hourly limits to a signed-out reader through free_limits(), null while AI is off", async () => {
    const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    const first = await readChatSettings(admin);
    const { data, error } = await anon.rpc("free_limits");
    const second = await readChatSettings(admin);
    expect(error).toBeNull();
    const got = data as Record<string, unknown>;
    expect(got).toHaveProperty("vFreePerHour");
    expect(got).toHaveProperty("vPassPerHour");
    if (JSON.stringify(first) !== JSON.stringify(second)) return;
    expect(got.vFreePerHour).toBe(first.aiEnabled ? first.perPersonPerHour : null);
    expect(got.vPassPerHour).toBe(first.aiEnabled ? first.premiumPerPersonPerHour : null);
  });
});
