/**
 * Integration test: the PYQs tab switch (migration 0341, owner 2026-12-10).
 *
 * Pins what the database enforces: paywall_settings.pyqs_tab_mode starts on
 * the split, takes only split / new / old, and free_limits() hands it out (the
 * header and V read it there, signed out). Each test puts the row back.
 *
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { takeSettingsTurn } from "./helpers/settingsTurn";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

describe.skipIf(!HAS_ENV)("the PYQs tab switch (0341)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let before: string | null = null;
  let releaseSettings: (() => void) | undefined;

  beforeAll(async () => {
    // The shared settings row: one file at a time (helpers/settingsTurn).
    releaseSettings = await takeSettingsTurn("pyqs-tab-mode.integration");
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const { data, error } = await admin.from("paywall_settings").select("pyqs_tab_mode").eq("id", true).single();
    if (error) throw new Error(error.message);
    before = (data as { pyqs_tab_mode: string }).pyqs_tab_mode;
  });
  afterAll(async () => {
    try {
      if (admin && before) await admin.from("paywall_settings").update({ pyqs_tab_mode: before }).eq("id", true);
    } finally {
      releaseSettings?.();
    }
  });

  it("takes split, new and old, and free_limits() hands the position to a signed-out reader", async () => {
    for (const mode of ["new", "old", "split"]) {
      expect((await admin.from("paywall_settings").update({ pyqs_tab_mode: mode }).eq("id", true)).error).toBeNull();
      const { data, error } = await anon.rpc("free_limits");
      expect(error).toBeNull();
      expect((data as Record<string, unknown>).pyqsTabMode).toBe(mode);
    }
  });

  it("refuses any other value and an empty one", async () => {
    expect((await admin.from("paywall_settings").update({ pyqs_tab_mode: "maybe" }).eq("id", true)).error).not.toBeNull();
    expect((await admin.from("paywall_settings").update({ pyqs_tab_mode: null }).eq("id", true)).error).not.toBeNull();
  });

  it("keeps the other limits in free_limits() (the function is rebuilt, nothing dropped)", async () => {
    const { data } = await anon.rpc("free_limits");
    for (const k of ["reveals", "intlReveals", "drill", "saves", "mocks", "chapterTests", "projectionDays", "papersPerDay", "practiceTestsPerDay", "answerCheckPricePaise", "scoreReportPricePaise"]) {
      expect(data).toHaveProperty(k);
    }
  });
});
