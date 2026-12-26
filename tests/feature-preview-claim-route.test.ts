/**
 * POST /api/feature-preview/claim (migration 0382): may this signed-in student
 * see a feature's preview now? Records the showing and answers in one step, so
 * an account sees each preview once ever, across devices. The other half of
 * the split gets no, and its first meeting is recorded with shown = false
 * (0383), so both halves can be compared. The five later previews also need
 * chat_settings.feature_previews on; while it is off the answer says so and
 * nothing is written.
 */
import { vi, describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const { sessionUser, superadmin, upsert, rate, settings } = vi.hoisted(() => ({
  sessionUser: vi.fn(),
  superadmin: vi.fn(),
  upsert: vi.fn(),
  rate: vi.fn(),
  settings: vi.fn(),
}));
vi.mock("@/lib/chat/settingsAdmin", () => ({ readChatSettings: () => settings() }));
vi.mock("@/lib/auth", () => ({ getSessionUser: () => sessionUser(), isSuperadmin: (id: string) => superadmin(id) }));
vi.mock("@/lib/rate-limit", () => ({ checkAndIncrement: () => rate() }));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: () => ({
    from: (table: string) => ({
      upsert: (row: unknown, opts: unknown) => ({ select: (cols: string) => upsert(table, row, opts, cols) }),
    }),
  }),
}));

import { POST } from "@/app/api/feature-preview/claim/route";

const ODD = "11111111-2222-4333-8444-555555555555";
const EVEN = "11111111-2222-4333-8444-555555525555";
const req = (body: unknown) =>
  new NextRequest("https://www.pyqvault.com/api/feature-preview/claim", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

beforeEach(() => {
  vi.clearAllMocks();
  sessionUser.mockResolvedValue({ id: ODD, email: "s@test.local" });
  superadmin.mockResolvedValue(false);
  rate.mockResolvedValue({ ok: true });
  upsert.mockResolvedValue({ data: [{ feature: "ask_box" }], error: null });
  settings.mockResolvedValue({ featurePreviews: true });
});

describe("POST /api/feature-preview/claim", () => {
  it("refuses an unknown feature or a body it cannot read, before any write", async () => {
    expect((await POST(req({ feature: "nope" }))).status).toBe(400);
    expect((await POST(req({}))).status).toBe(400);
    expect((await POST(req("not json"))).status).toBe(400);
    expect(upsert).not.toHaveBeenCalled();
  });

  it("needs a signed-in account", async () => {
    sessionUser.mockResolvedValueOnce(null);
    const res = await POST(req({ feature: "ask_box" }));
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ ok: false, error: "Sign in first." });
    expect(upsert).not.toHaveBeenCalled();
  });

  it("shows it the first time and records the showing for this account", async () => {
    const res = await POST(req({ feature: "ask_box" }));
    expect(await res.json()).toEqual({ ok: true, show: true });
    expect(upsert).toHaveBeenCalledWith(
      "feature_previews",
      { user_id: ODD, feature: "ask_box", shown: true },
      { onConflict: "user_id,feature", ignoreDuplicates: true },
      "feature"
    );
  });

  it("says no once the account has seen it (the row was already there)", async () => {
    upsert.mockResolvedValueOnce({ data: [], error: null });
    expect(await (await POST(req({ feature: "ask_box" }))).json()).toEqual({ ok: true, show: false });
  });

  it("says no to the other half of the split and records its first meeting as not shown", async () => {
    sessionUser.mockResolvedValueOnce({ id: EVEN, email: "s@test.local" });
    expect(await (await POST(req({ feature: "ask_box" }))).json()).toEqual({ ok: true, show: false });
    expect(upsert).toHaveBeenCalledWith(
      "feature_previews",
      { user_id: EVEN, feature: "ask_box", shown: false },
      { onConflict: "user_id,feature", ignoreDuplicates: true },
      "feature"
    );
  });

  it("holds the five later previews while their switch is off, writing nothing and asking the device to try again later", async () => {
    settings.mockResolvedValue({ featurePreviews: false });
    for (const feature of ["hint", "step_by_step", "fix_mistakes", "photo_question", "learn"]) {
      expect(await (await POST(req({ feature }))).json()).toEqual({ ok: true, show: false, off: true });
    }
    expect(upsert).not.toHaveBeenCalled();
    // The box rides its own feature's switch, so this one does not hold it.
    expect(await (await POST(req({ feature: "ask_box" }))).json()).toEqual({ ok: true, show: true });
  });

  it("shows a later preview once its switch is on", async () => {
    upsert.mockResolvedValueOnce({ data: [{ feature: "hint" }], error: null });
    expect(await (await POST(req({ feature: "hint" }))).json()).toEqual({ ok: true, show: true });
    expect(upsert).toHaveBeenCalledWith(
      "feature_previews",
      { user_id: ODD, feature: "hint", shown: true },
      { onConflict: "user_id,feature", ignoreDuplicates: true },
      "feature"
    );
  });

  it("shows the owner the popup whichever half their id is in", async () => {
    sessionUser.mockResolvedValueOnce({ id: EVEN, email: "o@test.local" });
    superadmin.mockResolvedValueOnce(true);
    expect(await (await POST(req({ feature: "ask_box" }))).json()).toEqual({ ok: true, show: true });
  });

  it("answers no, not an error page, when the database fails, and logs it", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    upsert.mockResolvedValueOnce({ data: null, error: { message: "boom" } });
    const res = await POST(req({ feature: "ask_box" }));
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ ok: false, error: "Could not check that just now." });
    expect(log).toHaveBeenCalled();
    log.mockRestore();
  });

  it("slows down a client that asks too often", async () => {
    rate.mockResolvedValueOnce({ ok: false, retryAfter: 60 });
    const res = await POST(req({ feature: "ask_box" }));
    expect(res.status).toBe(429);
    expect(upsert).not.toHaveBeenCalled();
  });
});
