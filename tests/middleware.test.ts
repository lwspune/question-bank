/**
 * Pure unit test for the route guard middleware.
 * Mocks @supabase/ssr so this runs without a live database.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { INTL_EXAMS } from "@/lib/sites/intl";

let mockUser: { id: string } | null = null;

vi.mock("@supabase/ssr", () => ({
  createServerClient: vi.fn(() => ({
    auth: {
      getUser: vi.fn(async () => ({ data: { user: mockUser }, error: null })),
    },
  })),
}));

beforeEach(() => {
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon-test-key";
  mockUser = null;
});

describe("middleware route guard", () => {
  it("redirects unauthenticated /dashboard requests to /browse (public-pivot)", async () => {
    // Post Phase A of the public-product pivot: anon users hitting an admin
    // route land on the public browse page (login is reachable from the
    // AppHeader Sign in button).
    const { updateSession } = await import("@/lib/supabase/middleware");
    const req = new NextRequest("http://localhost:3000/dashboard");
    const res = await updateSession(req);

    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toContain("/browse");
  });

  it("does not redirect /login itself", async () => {
    const { updateSession } = await import("@/lib/supabase/middleware");
    const req = new NextRequest("http://localhost:3000/login");
    const res = await updateSession(req);

    expect([200, 204]).toContain(res.status);
  });

  it("sends a signed-in visitor on /login into the site", async () => {
    mockUser = { id: "00000000-0000-0000-0000-000000000001" };
    const { updateSession } = await import("@/lib/supabase/middleware");
    const res = await updateSession(
      new NextRequest("http://localhost:3000/login")
    );

    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("http://localhost:3000/dashboard");
  });

  it("honours a safe ?next= for a signed-in visitor on /signup", async () => {
    mockUser = { id: "00000000-0000-0000-0000-000000000001" };
    const { updateSession } = await import("@/lib/supabase/middleware");
    const res = await updateSession(
      new NextRequest("http://localhost:3000/signup?next=%2Fmock%2Fnda-2024-i")
    );

    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe(
      "http://localhost:3000/mock/nda-2024-i"
    );
  });

  it("still shows /signup to a signed-out visitor", async () => {
    const { updateSession } = await import("@/lib/supabase/middleware");
    const res = await updateSession(
      new NextRequest("http://localhost:3000/signup?next=/me")
    );

    expect([200, 204]).toContain(res.status);
  });

  it("allows authenticated users through to /dashboard", async () => {
    mockUser = { id: "00000000-0000-0000-0000-000000000001" };
    const { updateSession } = await import("@/lib/supabase/middleware");
    const req = new NextRequest("http://localhost:3000/dashboard");
    const res = await updateSession(req);

    expect([200, 204]).toContain(res.status);
  });
});

describe("middleware matcher scope", () => {
  // The middleware runs a Supabase auth.getUser() network call on every matched
  // request. Scoping it to the signed-in surfaces only (the four self-guarding
  // authenticated route prefixes) keeps that cost off the public, anon-heavy
  // traffic (/browse, /notes, /guide, ...) — which was ~40% of Vercel Active
  // CPU (the entire Edge runtime line). See the 2026-06-27 Decisions entry.
  const AUTH_PREFIXES = ["/dashboard", "/account", "/upload", "/uploads"];
  // Exact paths only: a signed-in visitor here is sent into the site.
  const AUTH_PAGES = ["/login", "/signup"];

  it("scopes the matcher to authenticated surfaces only — no public catch-all", async () => {
    const { config } = await import("@/middleware");
    expect(Array.isArray(config.matcher)).toBe(true);

    for (const entry of config.matcher) {
      // intl.pyqvault.com (2026-10-30): the one catch-all runs on every host
      // EXCEPT production www, whose public pages stay middleware-free.
      if (typeof entry !== "string") {
        expect(entry.missing).toEqual([{ type: "host", value: "www\\.pyqvault\\.com" }]);
        continue;
      }
      // The old broad matcher was a negative-lookahead catch-all "/((?!...).*)"
      // that ran middleware on every public page. Guard against regressing to it.
      expect(entry.startsWith("/((")).toBe(false);
      // A plain entry is a signed-in surface, or an intl page www must move
      // (lib/sites/intl; tests/intl-middleware.test.ts checks those in full).
      const intlPage =
        entry === "/intl" || entry.startsWith("/intl/") || INTL_EXAMS.some((e) => entry.includes(e.slug));
      // "/" exactly (2026-11-06): the homepage is cached and middleware routes
      // signed-in visitors off it (routeHome). A signed-out request makes no
      // auth call there, and it replaces a full page render per visit.
      // "/browse" exactly (2026-11-07): its bare landing is cached; the
      // middleware there only reads cookie names (browseLandingRewrite).
      const homepage = entry === "/" || entry === "/browse";
      // The teacher site's pages (2026-12-05): www moves them to their own host
      // (lib/sites/teacher; tests/teacher-site.test.ts).
      const teacherPage = entry === "/teacher" || entry.startsWith("/teacher/");
      // The partner portal's pages (2026-12-11): www moves them to data.pyqvault.com
      // (lib/sites/data; tests/data-portal-pure.test.ts).
      const dataPage = entry === "/data" || entry.startsWith("/data/");
      expect(
        homepage ||
          intlPage ||
          teacherPage ||
          dataPage ||
          AUTH_PAGES.includes(entry) ||
          AUTH_PREFIXES.some(
            (p) => entry === p || entry.startsWith(p + "/")
          ),
        entry
      ).toBe(true);
    }
  });

  it("covers every authenticated prefix (and its subpaths)", async () => {
    const { config } = await import("@/middleware");
    for (const prefix of AUTH_PREFIXES) {
      expect(config.matcher).toContain(prefix);
      expect(config.matcher).toContain(`${prefix}/:path*`);
    }
  });

  it("covers the sign-in and sign-up pages", async () => {
    const { config } = await import("@/middleware");
    for (const page of AUTH_PAGES) expect(config.matcher).toContain(page);
  });
});

describe("the data portal's session rewrite", () => {
  it("rewrites to the portal page", async () => {
    const { rewriteWithSession } = await import("@/lib/supabase/middleware");
    const res = await rewriteWithSession(new NextRequest("http://data.localhost:3000/keys"), "/data/keys");
    expect(res.headers.get("x-middleware-rewrite")).toBe("http://data.localhost:3000/data/keys");
  });

  it("never redirects, signed in or not (the page decides)", async () => {
    const { rewriteWithSession } = await import("@/lib/supabase/middleware");
    mockUser = { id: "00000000-0000-0000-0000-000000000001" };
    const res = await rewriteWithSession(new NextRequest("http://data.localhost:3000/login"), "/data/login");
    expect(res.headers.get("location")).toBeNull();
    expect(res.headers.get("x-middleware-rewrite")).toBe("http://data.localhost:3000/data/login");
  });
});
