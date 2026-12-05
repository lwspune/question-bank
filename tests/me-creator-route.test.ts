/**
 * /api/me/creator (migration 0319): the "Join the creator program" card on /me.
 * GET says which state to show; POST sends the application. Only graduates are
 * asked (stage "college" or a graduate exam), never on the intl site, never
 * once the account has applied or is a creator, and not once the seats are full.
 */
import { vi, describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const session = vi.fn();
vi.mock("@/lib/auth", () => ({ getSessionUser: () => session() }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: vi.fn(() => ({})) }));
vi.mock("@/lib/creators/applications", () => ({
  readMyApplication: vi.fn(async () => null),
  readJoinContext: vi.fn(async () => ({ stage: "college", exams: [], mobile: "919876543210", isCreator: false, seatsLeft: 97, seatCap: 100 })),
  submitApplication: vi.fn(async () => "sent"),
}));

import { readJoinContext, readMyApplication, submitApplication } from "@/lib/creators/applications";
import { GET, POST } from "@/app/api/me/creator/route";

const req = (method: "GET" | "POST", body?: unknown, host = "www.pyqvault.com") =>
  new NextRequest(`https://${host}/api/me/creator`, {
    method,
    headers: { host, "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

const form = { name: "Rohan Patil", mobile: "9876543210", platform: "instagram", channel: "@rohan.ssc", followers: "2400", graduate: true };

beforeEach(() => {
  vi.clearAllMocks();
  session.mockResolvedValue({ id: "u1" });
});

describe("GET /api/me/creator", () => {
  it("is 401 signed out", async () => {
    session.mockResolvedValue(null);
    expect((await GET(req("GET"))).status).toBe(401);
  });

  it("invites a graduate, with the offer and their saved mobile filled in", async () => {
    const body = await (await GET(req("GET"))).json();
    expect(body).toMatchObject({ show: "join", title: "Join the creator program", subtitle: "Earn 50% of what your students buy", mobile: "9876543210" });
    expect(body.offer).toContain("We are taking only 100 creators in this first round.");
  });

  it("shows nothing to a student who is not a graduate", async () => {
    vi.mocked(readJoinContext).mockResolvedValueOnce({ stage: "class-12", exams: ["jee-mains"], mobile: null, isCreator: false, seatsLeft: 97, seatCap: 100 });
    expect(await (await GET(req("GET"))).json()).toEqual({ show: "none" });
  });

  it("shows nothing to a creator, or once the seats are full", async () => {
    vi.mocked(readJoinContext).mockResolvedValueOnce({ stage: "college", exams: [], mobile: null, isCreator: true, seatsLeft: 97, seatCap: 100 });
    expect(await (await GET(req("GET"))).json()).toEqual({ show: "none" });
    vi.mocked(readJoinContext).mockResolvedValueOnce({ stage: "college", exams: [], mobile: null, isCreator: false, seatsLeft: 0, seatCap: 100 });
    expect(await (await GET(req("GET"))).json()).toEqual({ show: "none" });
  });

  it("says sent or not this time after applying", async () => {
    vi.mocked(readMyApplication).mockResolvedValueOnce({ status: "pending", rejectReason: null });
    expect(await (await GET(req("GET"))).json()).toEqual({ show: "pending" });
    vi.mocked(readMyApplication).mockResolvedValueOnce({ status: "rejected", rejectReason: "private note" });
    const body = await (await GET(req("GET"))).json();
    expect(body).toEqual({ show: "rejected" });
  });

  it("shows nothing for an approved application (the creator card takes over)", async () => {
    vi.mocked(readMyApplication).mockResolvedValueOnce({ status: "approved", rejectReason: null });
    expect(await (await GET(req("GET"))).json()).toEqual({ show: "none" });
  });

  it("shows nothing on the intl site", async () => {
    expect(await (await GET(req("GET", undefined, "intl.pyqvault.com"))).json()).toEqual({ show: "none" });
    expect(readJoinContext).not.toHaveBeenCalled();
  });
});

describe("POST /api/me/creator", () => {
  it("sends a valid application from a graduate", async () => {
    const res = await POST(req("POST", form));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ show: "pending" });
    expect(submitApplication).toHaveBeenCalledWith({}, "u1", {
      name: "Rohan Patil",
      mobile: "9876543210",
      platform: "instagram",
      channel: "@rohan.ssc",
      followers: 2400,
    });
  });

  it("refuses an invalid form with the reason", async () => {
    const res = await POST(req("POST", { ...form, followers: "500" }));
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "The program needs at least 1,000 followers." });
    expect(submitApplication).not.toHaveBeenCalled();
  });

  it("refuses a student who is not invited", async () => {
    vi.mocked(readJoinContext).mockResolvedValueOnce({ stage: "class-12", exams: [], mobile: null, isCreator: false, seatsLeft: 97, seatCap: 100 });
    expect((await POST(req("POST", form))).status).toBe(403);
    expect(submitApplication).not.toHaveBeenCalled();
  });

  it("says so when they have applied before", async () => {
    vi.mocked(submitApplication).mockResolvedValueOnce("already");
    const res = await POST(req("POST", form));
    expect(res.status).toBe(409);
    expect(await res.json()).toEqual({ error: "You have already applied." });
  });
});
