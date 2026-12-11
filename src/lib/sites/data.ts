/**
 * data.pyqvault.com: the data API for partner companies (2026-12-11; the
 * contract is the partner guide, https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX).
 *
 * The host serves /v1/... from the API routes under /api/data/v1 and, at its
 * root, the partner portal (Phase 4), whose pages live under /data; www's
 * /data pages 308 here. Every other path answers the API's own 404. The routes
 * answer only here (or locally), so each has one address. Decided from the
 * PATH and the HOST HEADER in the middleware, like lib/sites/teacher.ts.
 *
 * ON AWS the name also needs the certificate, CloudFront and DNS steps in
 * scripts/aws/README.md ("Adding a domain").
 */
import type { HostDecision } from "@/lib/sites/intl";

export const DATA_ORIGIN = "https://data.pyqvault.com";

const DATA_HOSTNAME = new URL(DATA_ORIGIN).hostname;
/** Local development: browsers resolve any *.localhost name to this machine. */
const LOCAL_DATA_HOSTNAME = "data.localhost";
const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1"]);
const WWW_HOSTNAMES = new Set(["www.pyqvault.com", "pyqvault.com"]);

/** Where the API routes live in the app tree. */
export const DATA_API_TREE = "/api/data";
/** Where the portal's pages live in the app tree. */
export const DATA_TREE = "/data";
/** The portal's pages, each served at the same address on the data host. */
const PORTAL_PAGES = new Set(["/keys", "/changes", "/reports", "/docs", "/login"]);
/** Pages every host shares (the legal ones the portal links to). */
const SHARED_PAGES = new Set(["/terms", "/privacy"]);
const NEXT: HostDecision = { kind: "next" };

function hostname(host: string | null | undefined): string {
  return (host ?? "").trim().toLowerCase().split(":")[0] ?? "";
}

export function isDataHost(host: string | null | undefined): boolean {
  const name = hostname(host);
  return name === DATA_HOSTNAME || name === LOCAL_DATA_HOSTNAME;
}

/** Whether an API route may answer a request that came to this host. */
export function isDataApiRequestHost(host: string | null | undefined): boolean {
  return isDataHost(host) || LOCAL_HOSTNAMES.has(hostname(host));
}

export function isDataPagePath(pathname: string): boolean {
  return pathname === DATA_TREE || pathname.startsWith(`${DATA_TREE}/`);
}

/**
 * Whether the route Next rendered is a portal page, from the root layout's
 * selected segments. On the data host the browser path is "/docs", not
 * "/data/docs", so the path alone cannot tell on the server; the rendered
 * route can, and says the same in the browser.
 */
export function isDataRoute(segments: readonly string[]): boolean {
  return segments[0] === DATA_TREE.slice(1);
}

/**
 * Where www's /data pages move to: production www to the data origin,
 * localhost to data.localhost on the same port. null for any other host (a
 * preview), which then serves them as-is.
 */
export function dataOriginFor(host: string | null | undefined): string | null {
  const [name = "", port = ""] = (host ?? "").trim().toLowerCase().split(":");
  if (WWW_HOSTNAMES.has(name)) return DATA_ORIGIN;
  if (LOCAL_HOSTNAMES.has(name)) return `http://${LOCAL_DATA_HOSTNAME}:${port || "3000"}`;
  return null;
}

/** What a non-data host does with a /data page: moves it, permanently. */
export function dataFromWwwDecision(host: string | null | undefined, pathname: string, search: string): HostDecision {
  if (!isDataPagePath(pathname)) return NEXT;
  const origin = dataOriginFor(host);
  if (!origin) return NEXT;
  return { kind: "redirect", url: `${origin}${pathname.slice(DATA_TREE.length) || "/"}${search}`, permanent: true };
}

/**
 * Whether a rewritten path is a portal page or download, which read the
 * partner's sign-in (the middleware refreshes it there); robots.txt and the
 * API do not.
 */
export function isPortalSessionPath(path: string): boolean {
  const p = path.split("?")[0] ?? "";
  if (p === `${DATA_TREE}/robots.txt`) return false;
  return isDataPagePath(p) || p.startsWith(`${DATA_API_TREE}/portal/`);
}

/** /download/{exam}, or /download/{exam}/{lang} for a language's file (migration 0347). */
const DOWNLOAD_RE = /^\/download\/([a-z0-9-]{1,60})(?:\/(hi|mr|te|bn|ml))?$/;

export function dataHostDecision(pathname: string, search: string): HostDecision {
  if (pathname === "/v1" || pathname.startsWith("/v1/")) {
    return { kind: "rewrite", path: `${DATA_API_TREE}${pathname}${search}` };
  }
  if (pathname === "/") return { kind: "rewrite", path: `${DATA_TREE}${search}` };
  if (PORTAL_PAGES.has(pathname)) return { kind: "rewrite", path: `${DATA_TREE}${pathname}${search}` };
  if (pathname === "/robots.txt") return { kind: "rewrite", path: `${DATA_TREE}/robots.txt` };
  const download = DOWNLOAD_RE.exec(pathname);
  if (download) {
    const lang = download[2] ? `?lang=${download[2]}` : "";
    return { kind: "rewrite", path: `${DATA_API_TREE}/portal/download/${download[1]}${lang}` };
  }
  if (SHARED_PAGES.has(pathname) || pathname.startsWith("/_next/")) return NEXT;
  // A static file (icons, favicon): served from public/.
  if (/^\/[^/]+(\/[^/]+)*\.[a-z0-9]+$/i.test(pathname) && !pathname.startsWith(`${DATA_TREE}/`)) return NEXT;
  return { kind: "rewrite", path: `${DATA_API_TREE}/not-found` };
}
