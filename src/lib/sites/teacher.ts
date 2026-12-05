/**
 * createquestionpaper.pyqvault.com — the teacher site (2026-12-05,
 * TEACHER_SITE_SPEC.md). A question-paper maker for teachers on the same
 * codebase, the way intl.pyqvault.com is (lib/sites/intl.ts).
 *
 * Its pages live under /teacher. The teacher host serves them at its root and
 * keeps only the pages every host shares (sign-in, the account, legal, the API);
 * every PYQ Vault student page there 308s back to www, and www's /teacher pages
 * 308 to the teacher host, so each page has exactly one public address.
 *
 * Decided from the PATH and the HOST HEADER in the middleware, never by reading
 * the host inside a shared layout (CLAUDE.md, "One cookies() read in a SHARED
 * SHELL").
 *
 * MOVING TO ITS OWN DOMAIN later: change TEACHER_ORIGIN, add the new name to
 * scripts/aws (certificate, CloudFront, DNS) and the Supabase + Google sign-in
 * allow-lists. Nothing else names the host.
 */
import { SITE_URL } from "@/lib/brand";
import type { HostDecision } from "@/lib/sites/intl";

export const TEACHER_ORIGIN = "https://createquestionpaper.pyqvault.com";

const TEACHER_HOSTNAME = new URL(TEACHER_ORIGIN).hostname;
/** Local development: browsers resolve any *.localhost name to this machine. */
const LOCAL_TEACHER_HOSTNAME = "teacher.localhost";
const WWW_HOSTNAMES = new Set(["www.pyqvault.com", "pyqvault.com"]);
const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1"]);

/** The tree the teacher site's own pages live in. */
export const TEACHER_TREE = "/teacher";

const NEXT: HostDecision = { kind: "next" };

function splitHost(host: string | null | undefined): { name: string; port: string } {
  const [name = "", port = ""] = (host ?? "").trim().toLowerCase().split(":");
  return { name, port };
}

export function isTeacherHost(host: string | null | undefined): boolean {
  const { name } = splitHost(host);
  return name === TEACHER_HOSTNAME || name === LOCAL_TEACHER_HOSTNAME;
}

/** Whether a path is one of the teacher site's own pages (its look is chosen from this). */
export function isTeacherPagePath(pathname: string): boolean {
  return pathname === TEACHER_TREE || pathname.startsWith(`${TEACHER_TREE}/`);
}

/**
 * Where www's /teacher pages move to: production www to the teacher origin,
 * localhost to teacher.localhost on the same port. null for any other host
 * (a preview), which then serves every page as-is.
 */
export function teacherOriginFor(host: string | null | undefined): string | null {
  const { name, port } = splitHost(host);
  if (WWW_HOSTNAMES.has(name)) return TEACHER_ORIGIN;
  if (LOCAL_HOSTNAMES.has(name)) return `http://${LOCAL_TEACHER_HOSTNAME}:${port || "3000"}`;
  return null;
}

/** What a non-teacher host does with a /teacher page: moves it, permanently. */
export function teacherFromWwwDecision(host: string | null | undefined, pathname: string, search: string): HostDecision {
  if (!isTeacherPagePath(pathname)) return NEXT;
  const origin = teacherOriginFor(host);
  if (!origin) return NEXT;
  return { kind: "redirect", url: `${origin}${pathname.slice(TEACHER_TREE.length) || "/"}${search}`, permanent: true };
}

/** Pages every host shares: sign-in, the account, legal. */
const SHARED_EXACT = new Set([
  "/login",
  "/signup",
  "/forgot-password",
  "/terms",
  "/privacy",
  "/refunds",
  "/contact",
  "/opengraph-image",
]);
const SHARED_PREFIXES = ["/account", "/api", "/_next", TEACHER_TREE, "/unsubscribe"];

function isShared(pathname: string): boolean {
  if (SHARED_EXACT.has(pathname)) return true;
  if (SHARED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return true;
  // A static file (icons, favicon, manifest): served from public/.
  return /\/[^/]+\.[a-z0-9]+$/i.test(pathname);
}

/** What the teacher host does with a request for `pathname` (+ its `search`, "?..." or ""). */
/** The teacher site's own pages, served from /teacher<path> (Phase 2). */
const TEACHER_PAGES = ["/browse", "/papers", "/settings", "/pricing"] as const;

export function teacherHostDecision(pathname: string, search: string): HostDecision {
  if (pathname === "/") return { kind: "rewrite", path: TEACHER_TREE };
  if (pathname === "/robots.txt") return { kind: "rewrite", path: `${TEACHER_TREE}/robots.txt` };
  if (pathname === "/sitemap.xml") return { kind: "rewrite", path: `${TEACHER_TREE}/sitemap.xml` };
  // PYQ Vault's onboarding asks a student for exams and a mobile number; here
  // the handler records the teacher account and sends them on.
  if (pathname === "/welcome") return { kind: "rewrite", path: `${TEACHER_TREE}/welcome${search}` };
  // Phase 2: the builder (today's /browse view), My papers, the name and logo,
  // and the Teacher Plan, each under the same address a teacher types.
  if (TEACHER_PAGES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return { kind: "rewrite", path: `${TEACHER_TREE}${pathname}${search}` };
  }
  if (isShared(pathname)) return NEXT;
  return { kind: "redirect", url: `${SITE_URL}${pathname}${search}`, permanent: true };
}

/** A same-site relative path, or null for anything else (an off-site or protocol-relative URL). */
function sameSitePath(raw: string | null | undefined): string | null {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\")) return null;
  return raw;
}

/**
 * The `next` a teacher-site sign-in or sign-up link carries: through the
 * teacher /welcome (which records the teacher account), then on to `dest`
 * (default the home). Every sign-in path ends at `next`, so every teacher
 * passes /welcome whether the account is new or not.
 */
/**
 * Where the teacher /welcome sends someone once the account is recorded: the
 * `next` in its query (`search`, "?..." or ""), unwrapping one nested /welcome
 * (an email sign-up passes /welcome itself as well as its link's), else "/".
 */
export function teacherWelcomeDestination(search: string): string {
  let next = sameSitePath(new URLSearchParams(search).get("next"));
  for (let i = 0; next && (next === "/welcome" || next.startsWith("/welcome?")) && i < 3; i++) {
    next = sameSitePath(new URLSearchParams(next.slice("/welcome".length)).get("next"));
  }
  return next ?? "/";
}

export function teacherAuthNext(dest: string | null | undefined): string {
  const path = sameSitePath(dest) ?? "/";
  if (path === "/welcome" || path.startsWith("/welcome?")) return path;
  return `/welcome?next=${encodeURIComponent(path)}`;
}
