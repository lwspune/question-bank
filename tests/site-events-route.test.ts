/**
 * /api/v, the visitor counter's endpoint (migration 0318). It always answers
 * 204 with no body: a lost count must never show anyone an error, and a prober
 * learns nothing. It writes a row only for a valid, non-bot event; the country,
 * device, site and account come from the request, never from the body; the
 * session is read only when an auth cookie is present, so a signed-out page view
 * costs no auth call.
 *
 * The admin client and the session are mocked; the rules are real.
 */
import { vi, describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const insertSpy = vi.fn(async (_row: unknown) => ({ error: null as { message: string } | null }));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: vi.fn(() => ({ from: vi.fn(() => ({ insert: insertSpy })) })),
}));
vi.mock("@/lib/auth", () => ({ getSessionUser: vi.fn(async () => ({ id: "user-1", email: "a@example.com" })) }));

import { getSessionUser } from "@/lib/auth";
import { POST } from "@/app/api/v/route";

const VID = "abcdefghijklmnopqrstuv";
const PHONE_UA =
  "Mozilla/5.0 (Linux; Android 14; SM-A146B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36";

function post(body: unknown, headers: Record<string, string> = {}) {
  return new NextRequest("https://www.pyqvault.com/api/v", {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
    headers: {
      "content-type": "text/plain;charset=UTF-8",
      host: "www.pyqvault.com",
      "user-agent": PHONE_UA,
      "x-vercel-ip-country": "IN",
      ...headers,
    },
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  insertSpy.mockImplementation(async () => ({ error: null }));
});

describe("/api/v", () => {
  it("saves a signed-out page view with what only the server knows, and reads no session", async () => {
    const res = await POST(post({ v: VID, e: "page_view", p: "/browse?q=secret", a: { s: "chatgpt.com", m: "referral" } }));
    expect(res.status).toBe(204);
    expect(await res.text()).toBe("");
    expect(getSessionUser).not.toHaveBeenCalled();
    expect(insertSpy).toHaveBeenCalledTimes(1);
    expect(insertSpy.mock.calls[0][0]).toEqual({
      visitor_id: VID,
      event: "page_view",
      path: "/browse",
      props: null,
      source: "chatgpt.com",
      medium: "referral",
      campaign: null,
      referrer_host: null,
      country: "IN",
      device: "phone",
      site: "www",
      user_id: null,
      asn: null,
      ja4: null,
    });
  });

  it("records CloudFront's network and TLS fingerprint on AWS, never off it", async () => {
    const ja4 = "t13d1516h2_8daaf6152771_02713d6af862";
    const cf = { "cloudfront-viewer-asn": "14061", "cloudfront-viewer-ja4-fingerprint": ja4, "cloudfront-viewer-country": "US" };
    await POST(post({ v: VID, e: "page_view", p: "/" }, cf));
    expect(insertSpy.mock.calls[0][0]).toMatchObject({ asn: null, ja4: null });
    vi.stubEnv("HOST_PLATFORM", "aws");
    try {
      await POST(post({ v: VID, e: "page_view", p: "/" }, cf));
      expect(insertSpy.mock.calls[1][0]).toMatchObject({ asn: "14061", ja4, country: "US" });
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("adds the account when the viewer is signed in", async () => {
    await POST(post({ v: VID, e: "page_view", p: "/me" }, { cookie: "sb-abcdefghijklmnop-auth-token=xyz" }));
    expect(getSessionUser).toHaveBeenCalledTimes(1);
    expect(insertSpy.mock.calls[0][0]).toMatchObject({ user_id: "user-1" });
  });

  it("counts the visit anonymously when the session read fails", async () => {
    vi.mocked(getSessionUser).mockRejectedValueOnce(new Error("auth down"));
    const res = await POST(post({ v: VID, e: "page_view", p: "/me" }, { cookie: "sb-abcdefghijklmnop-auth-token=xyz" }));
    expect(res.status).toBe(204);
    expect(insertSpy.mock.calls[0][0]).toMatchObject({ user_id: null });
  });

  it("takes no country from the body", async () => {
    await POST(post({ v: VID, e: "page_view", p: "/", country: "US", c: "US" }, { "x-vercel-ip-country": "" }));
    expect(insertSpy.mock.calls[0][0]).toMatchObject({ country: null });
  });

  it("saves a funnel event with its properties", async () => {
    await POST(post({ v: VID, e: "reveal_wall_hit", p: "/browse", pr: { surface: "bank" } }));
    expect(insertSpy.mock.calls[0][0]).toMatchObject({ event: "reveal_wall_hit", props: { surface: "bank" } });
  });

  it("drops bots, by user agent or by the browser's own automation flag", async () => {
    await POST(post({ v: VID, e: "page_view", p: "/" }, { "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" }));
    await POST(post({ v: VID, e: "page_view", p: "/", wd: true }));
    expect(insertSpy).not.toHaveBeenCalled();
  });

  it("answers 204 and saves nothing for a bad body", async () => {
    for (const body of ["not json", "{}", JSON.stringify({ v: VID, e: "drop", p: "/" }), "x".repeat(5000)]) {
      const res = await POST(post(body));
      expect(res.status).toBe(204);
    }
    expect(insertSpy).not.toHaveBeenCalled();
  });

  it("still answers 204 when the insert fails", async () => {
    insertSpy.mockImplementationOnce(async () => ({ error: { message: "db down" } }));
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await POST(post({ v: VID, e: "page_view", p: "/" }));
    expect(res.status).toBe(204);
    expect(err).toHaveBeenCalled();
    err.mockRestore();
  });
});
