/**
 * POST /api/admin/creators (migration 0319): the owner's buttons on
 * /dashboard/creators. Superadmin only. Each action is checked before any
 * write: approve and reject an application, mark a video, give the Practice
 * Pass, end a creator, record a payout.
 */
import { vi, describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const { HttpError, superadmin } = vi.hoisted(() => {
  class HttpError extends Error {
    constructor(
      public status: number,
      message: string
    ) {
      super(message);
    }
  }
  return { HttpError, superadmin: vi.fn() };
});
vi.mock("@/lib/auth", () => ({ requireSuperadmin: () => superadmin(), HttpError }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: vi.fn(() => ({})) }));
vi.mock("@/lib/creators/applications", () => ({
  approveApplication: vi.fn(async () => ({ ok: true, handle: "rohan.ssc" })),
  rejectApplication: vi.fn(async () => true),
  reviewCreatorVideo: vi.fn(async () => true),
  grantCreatorPass: vi.fn(async () => ({ ok: true })),
}));
vi.mock("@/lib/creators/service", () => ({
  endCreator: vi.fn(async () => true),
  recordPayout: vi.fn(async () => undefined),
}));

import { approveApplication, grantCreatorPass, rejectApplication, reviewCreatorVideo } from "@/lib/creators/applications";
import { endCreator, recordPayout } from "@/lib/creators/service";
import { POST } from "@/app/api/admin/creators/route";

const ID = "11111111-2222-4333-8444-555555555555";
const req = (body: unknown) =>
  new NextRequest("https://www.pyqvault.com/api/admin/creators", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

beforeEach(() => {
  vi.clearAllMocks();
  superadmin.mockResolvedValue({ id: "owner" });
});

describe("POST /api/admin/creators", () => {
  it("is for the superadmin only", async () => {
    superadmin.mockRejectedValueOnce(new HttpError(403, "Only the platform admin can add or edit content."));
    expect((await POST(req({ action: "approve", id: ID }))).status).toBe(403);
    expect(approveApplication).not.toHaveBeenCalled();
  });

  it("approves, answering the handle, or says why not", async () => {
    expect(await (await POST(req({ action: "approve", id: ID }))).json()).toEqual({ ok: true, handle: "rohan.ssc" });
    vi.mocked(approveApplication).mockResolvedValueOnce({ ok: false, error: "All creator seats are used." });
    const res = await POST(req({ action: "approve", id: ID }));
    expect(res.status).toBe(409);
    expect(await res.json()).toEqual({ error: "All creator seats are used." });
  });

  it("rejects with an optional reason", async () => {
    await POST(req({ action: "reject", id: ID, reason: " Followers not as stated " }));
    expect(rejectApplication).toHaveBeenCalledWith({}, ID, "Followers not as stated");
    vi.mocked(rejectApplication).mockResolvedValueOnce(false);
    expect((await POST(req({ action: "reject", id: ID }))).status).toBe(409);
  });

  it("marks a video ok or not valid", async () => {
    await POST(req({ action: "video", id: ID, ok: true }));
    expect(reviewCreatorVideo).toHaveBeenCalledWith({}, ID, true, null);
    await POST(req({ action: "video", id: ID, ok: false, reason: "No #ad" }));
    expect(reviewCreatorVideo).toHaveBeenCalledWith({}, ID, false, "No #ad");
  });

  it("gives the pass as the owner, or says why not", async () => {
    await POST(req({ action: "pass", userId: ID }));
    expect(grantCreatorPass).toHaveBeenCalledWith({}, ID, "owner");
    vi.mocked(grantCreatorPass).mockResolvedValueOnce({ ok: false, error: "It needs 5 checked videos first." });
    expect((await POST(req({ action: "pass", userId: ID }))).status).toBe(409);
  });

  it("ends a creator", async () => {
    await POST(req({ action: "end", userId: ID }));
    expect(endCreator).toHaveBeenCalledWith({}, ID);
  });

  it("records a payout in rupees, refusing a bad amount or a repeated reference", async () => {
    await POST(req({ action: "payout", userId: ID, amount: "316", reference: "UPI123" }));
    expect(recordPayout).toHaveBeenCalledWith({}, { creatorId: ID, amountPaise: 31600, reference: "UPI123" });
    expect((await POST(req({ action: "payout", userId: ID, amount: "0", reference: "UPI1" }))).status).toBe(400);
    expect((await POST(req({ action: "payout", userId: ID, amount: "316", reference: "" }))).status).toBe(400);
    vi.mocked(recordPayout).mockRejectedValueOnce(new Error('payout: duplicate key value violates unique constraint "creator_payouts_reference_key"'));
    const dup = await POST(req({ action: "payout", userId: ID, amount: "316", reference: "UPI123" }));
    expect(dup.status).toBe(409);
    expect(await dup.json()).toEqual({ error: "That UPI reference is already recorded." });
  });

  it("refuses an unknown action or a bad id", async () => {
    expect((await POST(req({ action: "delete", id: ID }))).status).toBe(400);
    expect((await POST(req({ action: "approve", id: "x" }))).status).toBe(400);
  });
});
