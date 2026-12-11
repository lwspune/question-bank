import { NextResponse, type NextRequest } from "next/server";
import { rewriteWithSession, routeHome, updateSession } from "@/lib/supabase/middleware";
import { browseLandingRewrite } from "@/lib/questions/browseLandingRoute";
import { readCountry } from "@/lib/acquisition/country";
import {
  INTL_ORIGIN,
  intlHostDecision,
  isFormerIntlHost,
  isIntlHost,
  wwwHostDecision,
  type HostDecision,
} from "@/lib/sites/intl";
import { isTeacherHost, teacherFromWwwDecision, teacherHostDecision } from "@/lib/sites/teacher";
import { dataFromWwwDecision, dataHostDecision, isDataHost, isPortalSessionPath } from "@/lib/sites/data";

const SESSION_PREFIXES = ["/dashboard", "/account", "/upload", "/uploads"];

/** The signed-in surfaces whose session cookie this middleware refreshes (see the matcher note). */
export function needsSession(pathname: string): boolean {
  if (pathname === "/login" || pathname === "/signup") return true;
  return SESSION_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function apply(request: NextRequest, decision: HostDecision): NextResponse | null {
  if (decision.kind === "redirect") {
    return NextResponse.redirect(new URL(decision.url, request.url), decision.permanent ? 308 : 307);
  }
  if (decision.kind === "rewrite") {
    return NextResponse.rewrite(new URL(decision.path, request.url));
  }
  return null;
}

export async function middleware(request: NextRequest) {
  const host = request.headers.get("host");
  const { pathname, search } = request.nextUrl;

  // intl.pyqvault.com (2026-10-30): each page has one host. International exam
  // pages live on intl, PYQ Vault's on www; lib/sites/intl.ts decides.
  if (isFormerIntlHost(host)) {
    return NextResponse.redirect(new URL(`${pathname}${search}`, INTL_ORIGIN), 308);
  }
  // data.pyqvault.com (2026-12-11): the data API for partner companies. /v1
  // goes to the API routes (a key, never a session), the portal's pages to
  // /data with the sign-in refreshed, every other path to the API's 404.
  if (isDataHost(host)) {
    const data = dataHostDecision(pathname, search);
    if (data.kind === "rewrite" && isPortalSessionPath(data.path)) return rewriteWithSession(request, data.path);
    return apply(request, data) ?? NextResponse.next();
  }
  // createquestionpaper.pyqvault.com (2026-12-05, TEACHER_SITE_SPEC.md): the
  // teacher site's pages live under /teacher; lib/sites/teacher.ts decides.
  if (isTeacherHost(host)) {
    const teacher = apply(request, teacherHostDecision(pathname, search));
    if (teacher) return teacher;
    return needsSession(pathname) ? updateSession(request) : NextResponse.next();
  }
  const toTeacher = apply(request, teacherFromWwwDecision(host, pathname, search));
  if (toTeacher) return toTeacher;
  // The partner portal's pages (2026-12-11): www moves them to the data host.
  const toData = apply(request, dataFromWwwDecision(host, pathname, search));
  if (toData) return toData;
  const decision = isIntlHost(host)
    ? intlHostDecision(pathname, search)
    : wwwHostDecision(host, pathname, search);
  const moved = apply(request, decision);
  if (moved) return moved;

  // The homepage is cached; who sees which copy is decided here (routeHome).
  if (pathname === "/") return routeHome(request);

  // The bare /browse landing is cached for signed-out visitors, one copy per
  // country (browseLandingRewrite); every other /browse request is the live page.
  if (pathname === "/browse") {
    const cached = browseLandingRewrite({
      search,
      cookieNames: request.cookies.getAll().map((c) => c.name),
      qbExam: request.cookies.get("qb_exam")?.value,
      country: readCountry(request.headers),
      intlHost: isIntlHost(host),
    });
    return cached ? NextResponse.rewrite(new URL(cached, request.url)) : NextResponse.next();
  }

  return needsSession(pathname) ? updateSession(request) : NextResponse.next();
}

// Scope the middleware to the signed-in surfaces ONLY. updateSession() runs a
// Supabase auth.getUser() network round-trip on every matched request; running
// it on the public, anon-heavy traffic (/browse, /notes, /guide, /quiz, ...)
// burned ~40% of Vercel Active CPU (the whole Edge runtime line) for an auth
// check those pages never use. Each of these four prefixes also self-guards at
// the page level, so this is purely a cost change, not a security change. The
// only behavioural effect: a signed-in user's session cookie refreshes on these
// surfaces (+ server actions) rather than on every public page — fine for a
// public-first site. See the 2026-06-27 Decisions entry.
//
// /login and /signup are matched so a visitor who is ALREADY signed in is sent
// into the site instead of being shown the form (signedInAuthPageRedirect).
// Both are low-traffic and noindex, so the extra getUser() costs little.
//
// "/browse" (2026-11-07) is matched so its bare landing can be served from
// cache (browseLandingRewrite). No auth call there at all: a sign-in cookie
// just means the live page.
//
// "/" (2026-11-06) is matched so the cached homepage can still send signed-in
// visitors to their own home and put a signed-out visitor's chosen exam first
// (routeHome). Signed-out requests make no auth call there.
//
// intl.pyqvault.com (2026-10-30) adds two kinds of entry, and neither refreshes
// a session (needsSession still decides that):
// - On production www, the paths of the INTERNATIONAL exams, so they 308 to
//   intl. Next needs this list as a literal; a new intl exam adds its lines
//   here, and tests/intl-middleware.test.ts fails until it does.
// - Every page on every OTHER host (the intl host, localhost, previews). The
//   intl host must see every request to keep PYQ Vault pages off it; its
//   traffic is small, and production www is excluded by name.
export const config = {
  matcher: [
    "/",
    "/browse",
    "/dashboard",
    "/dashboard/:path*",
    "/account",
    "/account/:path*",
    "/upload",
    "/upload/:path*",
    "/uploads",
    "/uploads/:path*",
    "/login",
    "/signup",
    "/intl",
    "/intl/:path*",
    // The teacher site's pages (2026-12-05): www moves them to their own host.
    "/teacher",
    "/teacher/:path*",
    // The partner portal's pages (2026-12-11): www moves them to data.pyqvault.com.
    "/data",
    "/data/:path*",
    // IMAT
    "/exams/imat",
    "/notes/imat",
    "/notes/(imat-.*)",
    "/notes/print/(imat-.*)",
    "/formula/imat",
    "/formula/imat/:path*",
    "/mock/exam/imat",
    "/mock/exam/imat/:path*",
    "/mock/(imat-.*)",
    "/questions/imat",
    "/questions/imat/:path*",
    "/homework/exam/imat",
    "/homework/(imat-.*)",
    // ENEM (2026-11-15)
    "/exams/enem",
    "/notes/enem",
    "/notes/(enem-.*)",
    "/notes/print/(enem-.*)",
    "/formula/enem",
    "/formula/enem/:path*",
    "/mock/exam/enem",
    "/mock/exam/enem/:path*",
    "/mock/(enem-.*)",
    "/questions/enem",
    "/questions/enem/:path*",
    "/homework/exam/enem",
    "/homework/(enem-.*)",
    {
      source: "/((?!_next/static|_next/image|api/).*)",
      missing: [{ type: "host", value: "www\\.pyqvault\\.com" }],
    },
  ],
};
