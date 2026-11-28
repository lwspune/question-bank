/**
 * The bare `/browse` landing is a CACHED page for signed-out visitors
 * (2026-11-07). 48% of /browse renders carried no filters, and each one was a
 * fresh 200 KB server render of an exam picker that is the same for every
 * signed-out visitor. Middleware rewrites those requests to
 * /browse-start/<country>/<exam>, a cached copy built by the same render code
 * with a fixed, signed-out request:
 *
 * - <country>: the visitor's own two-letter country, or `none` without one.
 *   One copy per COUNTRY since 2026-11-28 (was India only): the pass price is
 *   per country and prices are DATA in `plans` (Gulf rows, edited at
 *   /dashboard/pricing), so a copy rendered with the visitor's own country is
 *   the page the live route would show, whatever pricing says that day. India
 *   only had sent every crawler outside India (Meta's, ~4,400 a day) to the
 *   live render.
 * - <exam>: `all` when the visitor chose no exam (the indexable copy), else
 *   the exam's slug, so it still comes first.
 *
 * Everything else reaches the live page exactly as before: any query string,
 * a sign-in cookie, a practice-only exam cookie (the page scopes to it), the
 * intl host.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const { pathToRegexp } = require("next/dist/compiled/path-to-regexp") as {
  pathToRegexp: (path: string) => RegExp;
};

const getUser = vi.fn(async () => ({ data: { user: null }, error: null }));
vi.mock("@supabase/ssr", () => ({ createServerClient: vi.fn(() => ({ auth: { getUser } })) }));

const { middleware, config } = await import("@/middleware");
const { landingCountryOf } = await import("@/lib/questions/browseLandingRoute");
const { default: nextConfig } = await import("../next.config.mjs");

function browse(path = "/browse", opts: { cookie?: string; country?: string | null; host?: string } = {}) {
  const host = opts.host ?? "www.pyqvault.com";
  const headers: Record<string, string> = { host };
  if (opts.cookie) headers.cookie = opts.cookie;
  if (opts.country !== null) headers["x-vercel-ip-country"] = opts.country ?? "IN";
  return new NextRequest(`https://${host}${path}`, { headers });
}

const rewriteOf = (res: Response) => res.headers.get("x-middleware-rewrite");

beforeEach(() => getUser.mockClear());

describe("middleware on bare /browse", () => {
  it("runs on /browse in production", () => {
    const literal = (config.matcher as unknown[]).filter((m): m is string => typeof m === "string");
    expect(literal.some((m) => pathToRegexp(m).test("/browse"))).toBe(true);
  });

  it("sends a signed-out visitor in India to India's cached landing", async () => {
    expect(rewriteOf(await middleware(browse()))).toBe("https://www.pyqvault.com/browse-start/IN/all");
    expect(getUser).not.toHaveBeenCalled();
  });

  it("sends a visitor anywhere else to their own country's copy, never India's", async () => {
    // AE has its own pass price (Gulf rows in `plans`); US has none of its own.
    // Both must get a copy rendered with their country, so the price is theirs.
    expect(rewriteOf(await middleware(browse("/browse", { country: "AE" })))).toBe(
      "https://www.pyqvault.com/browse-start/AE/all"
    );
    expect(rewriteOf(await middleware(browse("/browse", { country: "US" })))).toBe(
      "https://www.pyqvault.com/browse-start/US/all"
    );
  });

  it("gives a request with no country the `none` copy", async () => {
    expect(rewriteOf(await middleware(browse("/browse", { country: null })))).toBe(
      "https://www.pyqvault.com/browse-start/none/all"
    );
  });

  it("keeps a chosen exam first", async () => {
    expect(rewriteOf(await middleware(browse("/browse", { cookie: "qb_exam=nda" })))).toBe(
      "https://www.pyqvault.com/browse-start/IN/nda"
    );
    expect(rewriteOf(await middleware(browse("/browse", { cookie: "qb_exam=nda", country: "SA" })))).toBe(
      "https://www.pyqvault.com/browse-start/SA/nda"
    );
  });

  it("treats a cookie that is not an exam as no choice", async () => {
    expect(rewriteOf(await middleware(browse("/browse", { cookie: "qb_exam=nope" })))).toBe(
      "https://www.pyqvault.com/browse-start/IN/all"
    );
  });

  it("leaves everything else on the live page", async () => {
    const live = [
      browse("/browse?examId=01d193e7-74cf-4dd0-83b5-ef98ee221e67"),
      browse("/browse", { cookie: "sb-wunvtnqlzjrkvolslbnm-auth-token=x" }),
      browse("/browse", { cookie: "qb_exam=foundation-course" }), // practice-only: the page scopes to it
      browse("/browse", { host: "intl.pyqvault.com" }), // intl opens its own exam
    ];
    for (const req of live) {
      const res = await middleware(req);
      expect(rewriteOf(res), req.url).toBeNull();
      expect(res.headers.get("location"), req.url).toBeNull();
    }
    expect(getUser).not.toHaveBeenCalled();
  });
});

describe("the country segment of a cached copy", () => {
  it("is a two-letter country, or `none` for no country", () => {
    expect(landingCountryOf("IN")).toBe("IN");
    expect(landingCountryOf("AE")).toBe("AE");
    expect(landingCountryOf("none")).toBeNull();
  });

  it("is refused in any other shape, so a typed address cannot mint copies (404)", () => {
    for (const bad of ["in", "IND", "", "all", "nda", "None", "../x", "I N"]) {
      expect(landingCountryOf(bad), bad).toBeUndefined();
    }
  });
});

describe("the old one-segment copy addresses", () => {
  it("redirect to /browse (they were only ever a rewrite target)", async () => {
    const redirects = await (
      nextConfig as { redirects: () => Promise<{ source: string; destination: string; permanent: boolean }[]> }
    ).redirects();
    expect(redirects.filter((r) => r.source.startsWith("/browse-start"))).toEqual([
      { source: "/browse-start/:exam", destination: "/browse", permanent: true },
    ]);
  });
});

const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");
const PAGE = ["src", "app", "browse-start", "[country]", "[exam]", "page.tsx"] as const;

describe("the cached landing reads nothing about the request", () => {
  const REQUEST_READS = [
    "cookies(",
    "headers(",
    "getSessionUser",
    "getSessionMember",
    "getPageIdentity",
    "createSupabaseServerClient",
    "sessionHasAnyScope",
    "sessionPaperFree",
    "auth.getUser(",
    "force-dynamic",
  ];

  it("renders with the country in its own address, not a fixed one", () => {
    const src = read(...PAGE);
    expect(src).not.toContain("LANDING_COUNTRY");
    expect(src).toContain("landingCountryOf(");
  });

  it("in its page file", () => {
    const src = read(...PAGE);
    // `searchParams: {}` is the fixed empty request; reading the URL's is what is banned.
    for (const r of [...REQUEST_READS, "props.searchParams"]) expect(src, r).not.toContain(r);
    expect(src).toMatch(/export const revalidate = \d+/);
  });

  it("in the render code it shares with /browse (every request read lives in browse/page.tsx)", () => {
    const src = read("src", "app", "browse", "renderBrowse.tsx");
    for (const r of REQUEST_READS) expect(src, r).not.toContain(r);
  });

  it("indexes only the no-exam copy, and points every copy at /browse", () => {
    const src = read(...PAGE);
    expect(src).toMatch(/canonical:\s*"\/browse"/);
    expect(src).toMatch(/index:\s*false/);
  });
});
