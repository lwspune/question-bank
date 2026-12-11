import { describe, it, expect } from "vitest";
// Next's own copy of the library it compiles middleware matchers with.
const { pathToRegexp } = require("next/dist/compiled/path-to-regexp") as {
  pathToRegexp: (path: string) => RegExp;
};
import {
  DATA_ORIGIN,
  dataFromWwwDecision,
  dataHostDecision,
  dataOriginFor,
  isDataPagePath,
  isDataRoute,
  isPortalSessionPath,
} from "@/lib/sites/data";
import {
  CHANGE_REASONS,
  CHANGES_PAGE_SIZE,
  DAILY_LIMITS,
  USAGE_ENDPOINTS,
  PORTAL_MAX_ACTIVE_KEYS,
  grantStatus,
  istDayStart,
  istToday,
  parseChangesQuery,
  reasonLabel,
  usageLines,
  validateKeyName,
} from "@/lib/dataApi/portal";
import { config } from "@/middleware";

// The partner portal on data.pyqvault.com (Phase 4): its pages live under
// /data, served at the data host's root next to the API's /v1.

describe("the data host serves the portal", () => {
  it("shows the overview at the root", () => {
    expect(dataHostDecision("/", "")).toEqual({ kind: "rewrite", path: "/data" });
  });

  it("serves each portal page from /data, query kept", () => {
    for (const p of ["/keys", "/changes", "/reports", "/docs", "/login"]) {
      expect(dataHostDecision(p, "")).toEqual({ kind: "rewrite", path: `/data${p}` });
    }
    expect(dataHostDecision("/changes", "?reason=added&page=2")).toEqual({
      kind: "rewrite",
      path: "/data/changes?reason=added&page=2",
    });
  });

  it("serves an exam's file download from the portal route", () => {
    expect(dataHostDecision("/download/jee-mains", "")).toEqual({
      kind: "rewrite",
      path: "/api/data/portal/download/jee-mains",
    });
    expect(dataHostDecision("/download/JEE", "")).toEqual({ kind: "rewrite", path: "/api/data/not-found" });
    expect(dataHostDecision("/download/a/b", "")).toEqual({ kind: "rewrite", path: "/api/data/not-found" });
  });

  it("serves a language's file download from the same route, the language as a parameter", () => {
    expect(dataHostDecision("/download/jee-mains/hi", "")).toEqual({
      kind: "rewrite",
      path: "/api/data/portal/download/jee-mains?lang=hi",
    });
    expect(dataHostDecision("/download/jee-mains/fr", "")).toEqual({ kind: "rewrite", path: "/api/data/not-found" });
    expect(dataHostDecision("/download/jee-mains/en", "")).toEqual({ kind: "rewrite", path: "/api/data/not-found" });
  });

  it("keeps robots its own, and lets Next's files, static files and the legal pages through", () => {
    expect(dataHostDecision("/robots.txt", "")).toEqual({ kind: "rewrite", path: "/data/robots.txt" });
    for (const p of ["/_next/static/chunks/a.js", "/_next/data/x.json", "/icons/mark-96.png", "/favicon.ico", "/terms", "/privacy"]) {
      expect(dataHostDecision(p, ""), p).toEqual({ kind: "next" });
    }
  });

  it("refreshes the sign-in only for portal pages and downloads", () => {
    for (const p of ["/data", "/data/keys", "/data/changes?page=2", "/api/data/portal/download/nda"]) {
      expect(isPortalSessionPath(p), p).toBe(true);
    }
    for (const p of ["/data/robots.txt", "/api/data/v1/exams", "/api/data/not-found"]) {
      expect(isPortalSessionPath(p), p).toBe(false);
    }
  });

  it("answers everything else with the API's 404", () => {
    for (const p of ["/browse", "/data", "/data/keys", "/keys/x", "/signup", "/dashboard"]) {
      expect(dataHostDecision(p, ""), p).toEqual({ kind: "rewrite", path: "/api/data/not-found" });
    }
  });
});

describe("www's /data pages move to the data host", () => {
  it("knows its portal paths", () => {
    expect(isDataPagePath("/data")).toBe(true);
    expect(isDataPagePath("/data/keys")).toBe(true);
    expect(isDataPagePath("/database")).toBe(false);
  });

  // The browser path on the data host is "/docs", not "/data/docs", so the
  // server cannot tell a portal page from its path. The route Next rendered
  // (the root layout's selected segments) is "data" on the server and in the
  // browser alike, so student-only parts stay out of the first HTML.
  it("knows a portal page from the route Next rendered", () => {
    expect(isDataRoute(["data", "docs"])).toBe(true);
    expect(isDataRoute(["data"])).toBe(true);
    expect(isDataRoute(["database"])).toBe(false);
    expect(isDataRoute(["notes", "data"])).toBe(false);
    expect(isDataRoute([])).toBe(false);
  });

  it("finds the data origin for production www and for localhost only", () => {
    expect(dataOriginFor("www.pyqvault.com")).toBe(DATA_ORIGIN);
    expect(dataOriginFor("pyqvault.com")).toBe(DATA_ORIGIN);
    expect(dataOriginFor("localhost:3001")).toBe("http://data.localhost:3001");
    expect(dataOriginFor("localhost")).toBe("http://data.localhost:3000");
    expect(dataOriginFor("question-bank-x.vercel.app")).toBeNull();
  });

  it("redirects, path and query kept", () => {
    expect(dataFromWwwDecision("www.pyqvault.com", "/data/keys", "?a=1")).toEqual({
      kind: "redirect",
      url: "https://data.pyqvault.com/keys?a=1",
      permanent: true,
    });
    expect(dataFromWwwDecision("www.pyqvault.com", "/data", "")).toEqual({
      kind: "redirect",
      url: "https://data.pyqvault.com/",
      permanent: true,
    });
    expect(dataFromWwwDecision("www.pyqvault.com", "/browse", "")).toEqual({ kind: "next" });
    expect(dataFromWwwDecision("preview.vercel.app", "/data", "")).toEqual({ kind: "next" });
  });

  it("runs the middleware for /data on production www", () => {
    type Matcher = string | { source: string };
    const wwwPatterns = (config.matcher as Matcher[])
      .filter((m): m is string => typeof m === "string")
      .map((m) => pathToRegexp(m));
    for (const p of ["/data", "/data/keys", "/data/a/b"]) {
      expect(wwwPatterns.some((re) => re.test(p)), p).toBe(true);
    }
  });
});

describe("key names", () => {
  it("trims and accepts 1 to 60 characters", () => {
    expect(validateKeyName("  Production server ")).toEqual({ ok: true, name: "Production server" });
    expect(validateKeyName("x".repeat(60))).toEqual({ ok: true, name: "x".repeat(60) });
  });

  it("refuses an empty, too long or non-text name", () => {
    expect(validateKeyName("   ").ok).toBe(false);
    expect(validateKeyName("x".repeat(61)).ok).toBe(false);
    expect(validateKeyName(null).ok).toBe(false);
    expect(validateKeyName(42).ok).toBe(false);
  });

  it("caps a company at five working keys", () => {
    expect(PORTAL_MAX_ACTIVE_KEYS).toBe(5);
  });
});

describe("today's use against the daily limits", () => {
  it("mirrors data_api_authorize's caps: changes 500, snapshot 20, exams + question 500 together", () => {
    expect(DAILY_LIMITS.map((l) => [l.id, [...l.endpoints], l.cap])).toEqual([
      ["changes", ["changes"], 500],
      ["snapshot", ["snapshot"], 20],
      ["lookups", ["exams", "question", "reports"], 500],
      ["reports", ["report"], 200],
    ]);
  });

  it("counts every endpoint a limit names, once each", () => {
    expect([...USAGE_ENDPOINTS].sort()).toEqual(["changes", "exams", "question", "report", "reports", "snapshot"]);
  });

  it("adds exams and question calls into one line", () => {
    const used = usageLines({ changes: 2, snapshot: 1, exams: 1, question: 1, reports: 1, report: 3 });
    expect(used.map((u) => [u.id, u.used, u.cap])).toEqual([
      ["changes", 2, 500],
      ["snapshot", 1, 20],
      ["lookups", 3, 500],
      ["reports", 3, 200],
    ]);
    expect(usageLines({}).map((u) => u.used)).toEqual([0, 0, 0, 0]);
  });
});

describe("India's day", () => {
  it("starts at 00:00 IST, which is 18:30 UTC the day before", () => {
    expect(istDayStart(new Date("2026-12-11T10:00:00Z")).toISOString()).toBe("2026-12-10T18:30:00.000Z");
    expect(istDayStart(new Date("2026-12-11T19:00:00Z")).toISOString()).toBe("2026-12-11T18:30:00.000Z");
    expect(istToday(new Date("2026-12-11T19:00:00Z"))).toBe("2026-12-12");
    expect(istToday(new Date("2026-12-11T18:29:00Z"))).toBe("2026-12-11");
  });
});

describe("an exam's access", () => {
  const active = { status: "active", licence_ends_on: null };
  const grant = { starts_on: "2026-12-01", ends_on: "2027-11-30" };

  it("reads like data_api_authorize", () => {
    expect(grantStatus(grant, active, "2026-12-11")).toBe("active");
    expect(grantStatus(grant, active, "2026-11-30")).toBe("not_started");
    expect(grantStatus(grant, active, "2027-12-01")).toBe("ended");
    expect(grantStatus(grant, { status: "active", licence_ends_on: "2026-12-10" }, "2026-12-11")).toBe("ended");
    expect(grantStatus(grant, { status: "ended", licence_ends_on: null }, "2026-12-11")).toBe("ended");
    expect(grantStatus(grant, { status: "suspended", licence_ends_on: null }, "2026-12-11")).toBe("paused");
  });
});

describe("the changes page", () => {
  it("names every reason migrations 0344 and 0347 can log, in plain words", () => {
    expect(Object.keys(CHANGE_REASONS).sort()).toEqual(
      [
        "added",
        "answer_changed",
        "text_changed",
        "solution_changed",
        "figure_changed",
        "classification_changed",
        "details_changed",
        "free_mark",
        "no_longer_shared",
        "translation_changed",
      ].sort(),
    );
    expect(reasonLabel("answer_changed")).toBe("Answer corrected");
    expect(reasonLabel("something_new")).toBe("something_new");
  });

  it("reads a known reason and a page number, and ignores anything else", () => {
    expect(parseChangesQuery({})).toEqual({ reason: null, page: 1 });
    expect(parseChangesQuery({ reason: "added", page: "3" })).toEqual({ reason: "added", page: 3 });
    expect(parseChangesQuery({ reason: "drop table", page: "-2" })).toEqual({ reason: null, page: 1 });
    expect(parseChangesQuery({ reason: ["added", "x"], page: ["2"] })).toEqual({ reason: "added", page: 2 });
    expect(parseChangesQuery({ page: "999999" })).toEqual({ reason: null, page: 200 });
    expect(CHANGES_PAGE_SIZE).toBe(50);
  });
});
