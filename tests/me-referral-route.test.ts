/**
 * /api/me/referral (migration 0249): the inviter's card. GET reads the
 * student's code (null until they ask for one) and their counts; POST makes
 * the code on the first tap of "Get my invite link", so "links made" counts
 * students who asked, not page views (the flaw in the practise-together
 * numbers). Rupee passes only, so nothing on the intl site.
 */
import { vi, describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const session = vi.fn();
vi.mock("@/lib/auth", () => ({ getSessionUser: () => session() }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: vi.fn(() => ({})) }));
vi.mock("@/lib/referrals/service", () => ({
  readReferralCode: vi.fn(async () => null),
  getOrCreateReferralCode: vi.fn(async () => "K7QM2XPA"),
  readReferralStats: vi.fn(async () => ({ joined: 0, bought: 0, rewards: 0 })),
}));
vi.mock("@/lib/creators/service", () => ({ readCreatorCard: vi.fn(async () => null) }));
vi.mock("@/lib/creators/applications", () => ({
  readCreatorVideos: vi.fn(async () => [
    { id: "v1", url: "https://www.instagram.com/reel/A1", status: "ok", invalidReason: null, createdAt: "2026-12-05T00:00:00Z" },
  ]),
  creatorPassActive: vi.fn(async () => false),
}));

import { getOrCreateReferralCode, readReferralCode, readReferralStats } from "@/lib/referrals/service";
import { readCreatorCard } from "@/lib/creators/service";
import { readCreatorVideos } from "@/lib/creators/applications";
import { GET, POST } from "@/app/api/me/referral/route";

const req = (method: "GET" | "POST", host = "www.pyqvault.com") =>
  new NextRequest(`https://${host}/api/me/referral`, { method, headers: { host } });

beforeEach(() => {
  vi.clearAllMocks();
  session.mockResolvedValue({ id: "u1" });
});

describe("GET /api/me/referral", () => {
  it("is 401 signed out", async () => {
    session.mockResolvedValue(null);
    expect((await GET(req("GET"))).status).toBe(401);
  });

  it("answers no link before the student asks, with the offer line", async () => {
    const body = await (await GET(req("GET"))).json();
    expect(body).toMatchObject({ eligible: true, code: null, link: null });
    expect(body.line).toContain("25% off");
    expect(getOrCreateReferralCode).not.toHaveBeenCalled();
  });

  it("answers the link and counts once there is a code", async () => {
    vi.mocked(readReferralCode).mockResolvedValueOnce("K7QM2XPA");
    vi.mocked(readReferralStats).mockResolvedValueOnce({ joined: 2, bought: 1, rewards: 1 });
    const body = await (await GET(req("GET"))).json();
    expect(body).toMatchObject({
      code: "K7QM2XPA",
      link: "https://www.pyqvault.com/r/K7QM2XPA",
      line: "2 friends joined · 1 bought a pass · 30 of 180 free days earned.",
    });
    expect(body.shareText).toContain("https://www.pyqvault.com/r/K7QM2XPA");
  });

  // Creator programme (2026-12-04): a creator is paid in cash, so their card
  // and share message promise no discount and no free days.
  it("gives a creator their own card: counts, and no discount in the share message", async () => {
    vi.mocked(readReferralCode).mockResolvedValueOnce("K7QM2XPA");
    vi.mocked(readCreatorCard).mockResolvedValueOnce({ pct: 50, joined: 12, buyers: 3 });
    const body = await (await GET(req("GET"))).json();
    expect(body).toMatchObject({
      creator: true,
      subtitle: "50% of what your students buy",
      line: "12 students joined through your link · 3 bought",
    });
    expect(body.shareText).toContain("https://www.pyqvault.com/r/K7QM2XPA");
    expect(body.shareText).not.toContain("% off");
    expect(body.offer).not.toContain("% off");
    // The free Practice Pass after 5 checked videos (0319).
    expect(body.videos).toMatchObject({ checked: 1, need: 5, passActive: false });
    expect(body.videos.items).toEqual([{ url: "https://www.instagram.com/reel/A1", status: "ok", reason: null }]);
  });

  it("reads no videos for a student who is not a creator", async () => {
    const body = await (await GET(req("GET"))).json();
    expect(body.videos).toBeUndefined();
    expect(readCreatorVideos).not.toHaveBeenCalled();
  });

  it("is 503 when it cannot read", async () => {
    vi.mocked(readReferralCode).mockRejectedValueOnce(new Error("db down"));
    expect((await GET(req("GET"))).status).toBe(503);
  });

  it("is not offered on the intl site", async () => {
    expect(await (await GET(req("GET", "intl.pyqvault.com"))).json()).toEqual({ eligible: false });
  });
});

describe("POST /api/me/referral", () => {
  it("answers a creator's link without a discount in the message", async () => {
    vi.mocked(readCreatorCard).mockResolvedValueOnce({ pct: 50, joined: 0, buyers: 0 });
    const body = await (await POST(req("POST"))).json();
    expect(body.shareText).not.toContain("% off");
  });

  it("makes the code and answers the link", async () => {
    const res = await POST(req("POST"));
    expect(res.status).toBe(200);
    expect(getOrCreateReferralCode).toHaveBeenCalledWith(expect.anything(), "u1");
    expect(await res.json()).toMatchObject({ code: "K7QM2XPA", link: "https://www.pyqvault.com/r/K7QM2XPA" });
  });

  it("is 401 signed out and 404 on intl", async () => {
    expect((await POST(req("POST", "intl.pyqvault.com"))).status).toBe(404);
    session.mockResolvedValue(null);
    expect((await POST(req("POST"))).status).toBe(401);
  });
});
