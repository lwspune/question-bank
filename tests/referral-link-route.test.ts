/**
 * GET /r/<code> (migration 0249): the link a student sends. A well-formed code
 * parks the invite in an httpOnly qb_ref cookie (code + when it was opened)
 * and sends a signed-out visitor to /signup, tagged as a referral; a signed-in
 * visitor already has an account, so they go home. A malformed code sets
 * nothing. The code is checked against the database only at sign-up.
 */
import { vi, describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";

vi.mock("@/lib/auth", () => ({ getSessionUser: vi.fn(async () => null) }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: vi.fn(() => ({})) }));
vi.mock("@/lib/creators/service", () => ({ isActiveCreatorCode: vi.fn(async () => false) }));

import { getSessionUser } from "@/lib/auth";
import { isActiveCreatorCode } from "@/lib/creators/service";
import { GET } from "@/app/r/[code]/route";
import { readRefCookie } from "@/lib/referrals/referral";

const open = (code: string, query = "") =>
  GET(new NextRequest(`https://www.pyqvault.com/r/${code}${query}`), { params: Promise.resolve({ code }) });

beforeEach(() => vi.clearAllMocks());

describe("/r/<code>", () => {
  it("parks the invite and sends a new visitor to sign up", async () => {
    const res = await open("k7qm2xpa");
    expect(res.status).toBe(307);
    const to = new URL(res.headers.get("location")!);
    expect(to.pathname).toBe("/signup");
    expect(to.searchParams.get("utm_source")).toBe("referral");
    const cookie = res.cookies.get("qb_ref");
    expect(cookie?.httpOnly).toBe(true);
    expect(readRefCookie(cookie?.value)).toMatchObject({ code: "K7QM2XPA" });
  });

  it("sends a signed-in visitor home and parks nothing", async () => {
    vi.mocked(getSessionUser).mockResolvedValueOnce({ id: "u1" } as Awaited<ReturnType<typeof getSessionUser>>);
    const res = await open("K7QM2XPA");
    expect(new URL(res.headers.get("location")!).pathname).toBe("/me");
    expect(res.cookies.get("qb_ref")).toBeUndefined();
  });

  it("ignores a malformed code", async () => {
    const res = await open("not-a-code");
    expect(new URL(res.headers.get("location")!).pathname).toBe("/");
    expect(res.cookies.get("qb_ref")).toBeUndefined();
  });
});

// Creator programme (2026-12-04): a link can open a chosen page of ours, and a
// creator's link is tagged as its own channel, so the sign-up page does not
// promise a friend's 25% off and the creator's sign-ups read apart.
describe("/r/<code>?to=<page>", () => {
  it("sends a new visitor to the page, tagged, with the invite parked", async () => {
    const res = await open("K7QM2XPA", "?to=" + encodeURIComponent("/questions/nda/mathematics/matrices"));
    const to = new URL(res.headers.get("location")!);
    expect(to.pathname).toBe("/questions/nda/mathematics/matrices");
    expect(to.searchParams.get("utm_source")).toBe("referral");
    expect(readRefCookie(res.cookies.get("qb_ref")?.value)).toMatchObject({ code: "K7QM2XPA" });
  });

  it("sends a signed-in visitor to the page too, parking nothing", async () => {
    vi.mocked(getSessionUser).mockResolvedValueOnce({ id: "u1" } as Awaited<ReturnType<typeof getSessionUser>>);
    const res = await open("K7QM2XPA", "?to=/notes/nda-maths");
    expect(new URL(res.headers.get("location")!).pathname).toBe("/notes/nda-maths");
    expect(res.cookies.get("qb_ref")).toBeUndefined();
  });

  it("ignores a page outside the site and signs up as before", async () => {
    const res = await open("K7QM2XPA", "?to=" + encodeURIComponent("//evil.example/x"));
    const to = new URL(res.headers.get("location")!);
    expect(to.origin).toBe("https://www.pyqvault.com");
    expect(to.pathname).toBe("/signup");
  });
});

describe("a creator's link", () => {
  it("is tagged creator, not referral", async () => {
    vi.mocked(isActiveCreatorCode).mockResolvedValueOnce(true);
    const res = await open("K7QM2XPA");
    const to = new URL(res.headers.get("location")!);
    expect(to.pathname).toBe("/signup");
    expect(to.searchParams.get("utm_source")).toBe("creator");
    expect(to.searchParams.get("utm_medium")).toBe("creator");
    expect(readRefCookie(res.cookies.get("qb_ref")?.value)).toMatchObject({ code: "K7QM2XPA" });
  });

  it("still parks the invite when the creator lookup fails", async () => {
    vi.mocked(isActiveCreatorCode).mockRejectedValueOnce(new Error("db down"));
    const res = await open("K7QM2XPA");
    expect(new URL(res.headers.get("location")!).searchParams.get("utm_source")).toBe("referral");
    expect(res.cookies.get("qb_ref")).toBeDefined();
  });
});
