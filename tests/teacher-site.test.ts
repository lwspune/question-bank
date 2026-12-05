import { describe, it, expect } from "vitest";
// Next's own copy of the library it compiles middleware matchers with.
const { pathToRegexp } = require("next/dist/compiled/path-to-regexp") as {
  pathToRegexp: (path: string) => RegExp;
};
import {
  TEACHER_ORIGIN,
  isTeacherHost,
  isTeacherPagePath,
  teacherOriginFor,
  teacherHostDecision,
  teacherFromWwwDecision,
  teacherAuthNext,
  teacherWelcomeDestination,
} from "@/lib/sites/teacher";
import { isIntlHost } from "@/lib/sites/intl";
import { config } from "@/middleware";

// createquestionpaper.pyqvault.com (TEACHER_SITE_SPEC.md): the teacher site is a
// third host on the same codebase. Its pages live under /teacher; the teacher
// host serves them at the root and sends everything else back to www.

describe("which host is the teacher site", () => {
  it("is the production name and its local stand-in, with or without a port", () => {
    expect(TEACHER_ORIGIN).toBe("https://createquestionpaper.pyqvault.com");
    expect(isTeacherHost("createquestionpaper.pyqvault.com")).toBe(true);
    expect(isTeacherHost("CreateQuestionPaper.pyqvault.com:443")).toBe(true);
    expect(isTeacherHost("teacher.localhost:3000")).toBe(true);
  });

  it("is not www, the apex, intl, localhost or a missing host", () => {
    for (const h of ["www.pyqvault.com", "pyqvault.com", "intl.pyqvault.com", "localhost:3000", "", null, undefined]) {
      expect(isTeacherHost(h)).toBe(false);
    }
  });

  it("is never also the intl host", () => {
    expect(isIntlHost("createquestionpaper.pyqvault.com")).toBe(false);
  });
});

describe("where www sends a teacher page", () => {
  it("production www and the apex move /teacher pages to the teacher origin, path kept", () => {
    expect(teacherOriginFor("www.pyqvault.com")).toBe(TEACHER_ORIGIN);
    expect(teacherOriginFor("pyqvault.com")).toBe(TEACHER_ORIGIN);
    expect(teacherFromWwwDecision("www.pyqvault.com", "/teacher", "")).toEqual({
      kind: "redirect",
      url: `${TEACHER_ORIGIN}/`,
      permanent: true,
    });
    expect(teacherFromWwwDecision("www.pyqvault.com", "/teacher/welcome", "?next=%2F")).toEqual({
      kind: "redirect",
      url: `${TEACHER_ORIGIN}/welcome?next=%2F`,
      permanent: true,
    });
  });

  it("localhost moves them to teacher.localhost on the same port", () => {
    expect(teacherOriginFor("localhost:3001")).toBe("http://teacher.localhost:3001");
    expect(teacherOriginFor("localhost")).toBe("http://teacher.localhost:3000");
  });

  it("leaves every other www path, and any other host (a preview), alone", () => {
    expect(teacherFromWwwDecision("www.pyqvault.com", "/browse", "")).toEqual({ kind: "next" });
    expect(teacherFromWwwDecision("www.pyqvault.com", "/teachers", "")).toEqual({ kind: "next" });
    expect(teacherFromWwwDecision("question-bank-abc.vercel.app", "/teacher", "")).toEqual({ kind: "next" });
  });
});

describe("what the teacher host does with a request", () => {
  it("serves its home, robots and sitemap from the /teacher tree", () => {
    expect(teacherHostDecision("/", "")).toEqual({ kind: "rewrite", path: "/teacher" });
    expect(teacherHostDecision("/robots.txt", "")).toEqual({ kind: "rewrite", path: "/teacher/robots.txt" });
    expect(teacherHostDecision("/sitemap.xml", "")).toEqual({ kind: "rewrite", path: "/teacher/sitemap.xml" });
  });

  it("serves the builder, My papers, settings and pricing from the teacher tree, query kept (Phase 2)", () => {
    expect(teacherHostDecision("/browse", "?examId=x&page=2")).toEqual({ kind: "rewrite", path: "/teacher/browse?examId=x&page=2" });
    expect(teacherHostDecision("/papers", "")).toEqual({ kind: "rewrite", path: "/teacher/papers" });
    expect(teacherHostDecision("/papers/3f1c", "")).toEqual({ kind: "rewrite", path: "/teacher/papers/3f1c" });
    expect(teacherHostDecision("/settings", "")).toEqual({ kind: "rewrite", path: "/teacher/settings" });
    expect(teacherHostDecision("/pricing", "?from=x")).toEqual({ kind: "rewrite", path: "/teacher/pricing?from=x" });
  });

  it("records the teacher account at its own /welcome, keeping the query", () => {
    expect(teacherHostDecision("/welcome", "?next=%2F")).toEqual({ kind: "rewrite", path: "/teacher/welcome?next=%2F" });
  });

  it("serves sign-in, the account, legal pages, the API and static files as they are", () => {
    for (const p of [
      "/login",
      "/signup",
      "/forgot-password",
      "/account",
      "/account/delete",
      "/terms",
      "/privacy",
      "/refunds",
      "/contact",
      "/api/auth/callback",
      "/_next/static/chunks/a.js",
      "/teacher",
      "/teacher/welcome",
      "/favicon.ico",
      "/unsubscribe/abc",
    ]) {
      expect(teacherHostDecision(p, ""), p).toEqual({ kind: "next" });
    }
  });

  it("sends every PYQ Vault student page back to www, permanently, query kept", () => {
    for (const p of ["/me", "/notes/nda-maths", "/mock", "/dashboard", "/intl", "/papers-extra", "/browse-start"]) {
      expect(teacherHostDecision(p, "?a=1"), p).toEqual({
        kind: "redirect",
        url: `https://www.pyqvault.com${p}?a=1`,
        permanent: true,
      });
    }
  });
});

describe("the teacher look", () => {
  it("is decided from the /teacher path alone", () => {
    expect(isTeacherPagePath("/teacher")).toBe(true);
    expect(isTeacherPagePath("/teacher/welcome")).toBe(true);
    expect(isTeacherPagePath("/teachers")).toBe(false);
    expect(isTeacherPagePath("/login")).toBe(false);
  });
});

describe("sign-in on the teacher host always passes its /welcome", () => {
  it("wraps where the teacher is headed, which defaults to the home", () => {
    expect(teacherAuthNext(null)).toBe("/welcome?next=%2F");
    expect(teacherAuthNext("/teacher")).toBe("/welcome?next=%2Fteacher");
  });

  it("refuses an off-site destination", () => {
    expect(teacherAuthNext("//evil.example")).toBe("/welcome?next=%2F");
    expect(teacherAuthNext("https://evil.example")).toBe("/welcome?next=%2F");
  });

  it("does not wrap twice", () => {
    expect(teacherAuthNext("/welcome?next=%2F")).toBe("/welcome?next=%2F");
  });
});

describe("where the teacher /welcome sends someone on", () => {
  it("is the asked-for page, else the home", () => {
    expect(teacherWelcomeDestination("?next=%2Fteacher%2Fpapers")).toBe("/teacher/papers");
    expect(teacherWelcomeDestination("")).toBe("/");
  });

  it("unwraps a /welcome inside a /welcome (sign-up passes it once more)", () => {
    expect(teacherWelcomeDestination(`?next=${encodeURIComponent("/welcome?next=%2Fx")}`)).toBe("/x");
  });

  it("refuses an off-site destination", () => {
    expect(teacherWelcomeDestination("?next=%2F%2Fevil.example")).toBe("/");
    expect(teacherWelcomeDestination("?next=https%3A%2F%2Fevil.example")).toBe("/");
  });
});

describe("the middleware runs for /teacher on production www", () => {
  type Matcher = string | { source: string };
  const wwwPatterns = (config.matcher as Matcher[])
    .filter((m): m is string => typeof m === "string")
    .map((m) => pathToRegexp(m));
  const runsOnWww = (path: string) => wwwPatterns.some((re) => re.test(path));

  it("matches /teacher and every page under it", () => {
    for (const p of ["/teacher", "/teacher/welcome", "/teacher/a/b"]) expect(runsOnWww(p), p).toBe(true);
  });
});
