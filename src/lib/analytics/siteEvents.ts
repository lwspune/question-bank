/**
 * Pure core for the visitor counter (migration 0317 site_events, 2026-12-04).
 *
 * WHY IT EXISTS: Vercel Web Analytics counted every visitor, signed in or not,
 * and it only works on a Vercel-hosted domain. When the site moved to AWS on
 * 2026-12-04 its script began to 404, and signed-out visitors, referrers,
 * campaign tags (ChatGPT's utm_source) and the funnel events stopped being
 * counted. This replaces it with our own table, beside the sign-ups it is
 * compared with.
 *
 * WHAT A ROW IS: one page view, or one funnel event (FUNNEL_EVENTS), by one
 * browser. The browser is known only by a random id kept in its own storage
 * (`qb_vid`): no IP address, no name, nothing typed. A signed-in viewer's
 * account id is added by the server, never taken from the browser.
 *
 * READ EVERY COUNT AS A FLOOR, as with the events before it: ad blockers,
 * JavaScript off and the bot filter all keep real visits out.
 *
 * Pure (no DOM, no env, no network) so it is unit-tested; the browser sender is
 * lib/analytics/siteBeacon.ts and the endpoint is app/api/v/route.ts.
 * Spec: tests/site-events.test.ts.
 */
import { buildFunnelEvent, isFunnelEvent, type FunnelProps } from "./funnelEvents";
import { shouldLoadClarity } from "./clarity";

export const PAGE_VIEW = "page_view";

/** The browser-storage key holding the visitor id. */
export const VISITOR_ID_KEY = "qb_vid";

/** 16 random bytes as base64url is 22 characters; the range leaves room, the alphabet is the guard. */
export const VISITOR_ID_RE = /^[A-Za-z0-9_-]{16,40}$/;

/** Mirrors the CHECKs in migration 0317. */
export const PATH_MAX = 200;
export const SOURCE_MAX = 64;
export const REFERRER_MAX = 100;

export type Device = "phone" | "tablet" | "desktop";
export type Site = "www" | "intl" | "other";

export type SiteEventInput = {
  visitorId: string;
  event: string;
  path: string;
  props: FunnelProps | null;
  source: string | null;
  medium: string | null;
  campaign: string | null;
  referrerHost: string | null;
};

export type SiteEventRow = {
  visitor_id: string;
  event: string;
  path: string;
  props: FunnelProps | null;
  source: string | null;
  medium: string | null;
  campaign: string | null;
  referrer_host: string | null;
  country: string | null;
  device: Device;
  site: Site;
  user_id: string | null;
  /** CloudFront's network and TLS fingerprint (migration 0366), for /dashboard/bots. */
  asn: string | null;
  ja4: string | null;
};

/** Phone, tablet or desktop from the user agent. An Android tablet has no "Mobile" token; an iPad says iPad. */
export function classifyDevice(userAgent: string | null | undefined): Device {
  const ua = userAgent ?? "";
  if (/ipad|tablet/i.test(ua)) return "tablet";
  if (/android/i.test(ua)) return /mobile/i.test(ua) ? "phone" : "tablet";
  if (/iphone|ipod|mobile/i.test(ua)) return "phone";
  return "desktop";
}

/** Which of our sites served the page, from the Host header. */
export function siteOf(host: string | null | undefined): Site {
  const h = (host ?? "").toLowerCase().replace(/:\d+$/, "");
  if (h === "intl.pyqvault.com") return "intl";
  if (h === "www.pyqvault.com" || h === "pyqvault.com") return "www";
  return "other";
}

/**
 * The path alone: no query string (a search box's query can hold a name), no
 * hash, capped. Null for anything that is not a path on this site.
 */
export function cleanPath(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const path = raw.split(/[?#]/, 1)[0];
  if (!path.startsWith("/") || path.startsWith("//")) return null;
  return path.slice(0, PATH_MAX);
}

/** Staff pages are never counted: the same rule that keeps Clarity off them. */
export function isCountedPath(path: string): boolean {
  return shouldLoadClarity(path);
}

function clip(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t ? t.slice(0, max) : null;
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/**
 * Validate what a browser sent to /api/v. Short keys keep the beacon small:
 * `v` visitor id, `e` event, `p` path, `pr` funnel properties, `a` where the
 * visitor came from (`s` source, `m` medium, `c` campaign, `r` referrer host).
 * Over-long source fields are clipped, not refused: a clipped channel is still
 * a channel.
 */
export function parseSiteEventBody(raw: unknown): { ok: true; value: SiteEventInput } | { ok: false; error: string } {
  if (!isPlainObject(raw)) return { ok: false, error: "Body must be an object." };

  const visitorId = typeof raw.v === "string" ? raw.v : "";
  if (!VISITOR_ID_RE.test(visitorId)) return { ok: false, error: "Bad visitor id." };

  const path = cleanPath(raw.p);
  if (!path) return { ok: false, error: "Bad path." };
  if (!isCountedPath(path)) return { ok: false, error: "Path not counted." };

  const event = typeof raw.e === "string" ? raw.e : "";
  let props: FunnelProps | null = null;
  if (event === PAGE_VIEW) {
    if (raw.pr !== undefined && raw.pr !== null) return { ok: false, error: "A page view carries no properties." };
  } else if (isFunnelEvent(event)) {
    const built = buildFunnelEvent(event, raw.pr === null ? undefined : (raw.pr as FunnelProps | undefined));
    if (!built.ok) return { ok: false, error: built.error };
    props = built.value.props && Object.keys(built.value.props).length > 0 ? built.value.props : null;
  } else {
    return { ok: false, error: "Unknown event." };
  }

  const a = isPlainObject(raw.a) ? raw.a : {};
  return {
    ok: true,
    value: {
      visitorId,
      event,
      path,
      props,
      source: clip(a.s, SOURCE_MAX),
      medium: clip(a.m, SOURCE_MAX),
      campaign: clip(a.c, SOURCE_MAX),
      referrerHost: clip(a.r, REFERRER_MAX),
    },
  };
}

/** The row to insert: the browser's part plus what only the server knows. */
export function toSiteEventRow(
  input: SiteEventInput,
  ctx: { country: string | null; device: Device; site: Site; userId: string | null; asn?: string | null; ja4?: string | null }
): SiteEventRow {
  return {
    visitor_id: input.visitorId,
    event: input.event,
    path: input.path,
    props: input.props,
    source: input.source,
    medium: input.medium,
    campaign: input.campaign,
    referrer_host: input.referrerHost,
    country: ctx.country,
    device: ctx.device,
    site: ctx.site,
    user_id: ctx.userId,
    asn: ctx.asn ?? null,
    ja4: ctx.ja4 ?? null,
  };
}

/** The formats migration 0366's CHECKs accept: a plain AS number, a lowercase JA4. */
const ASN_RE = /^[1-9][0-9]{0,9}$/;
const JA4_RE = /^[a-z0-9]{10}_[0-9a-f]{12}_[0-9a-f]{12}$/;

/**
 * The network (AS number) and TLS fingerprint CloudFront names for the request,
 * read only on AWS (HOST_PLATFORM=aws, set by the Lambda's own settings): anywhere
 * else a visitor could send these headers themselves. A value in any other format
 * is dropped, so the database CHECK is never what catches it. They feed the
 * Block buttons on /dashboard/bots (edge_blocks, 0366).
 */
export function readEdgeFingerprint(
  headers: Pick<Headers, "get">,
  env: Record<string, string | undefined> = process.env
): { asn: string | null; ja4: string | null } {
  if (env.HOST_PLATFORM !== "aws") return { asn: null, ja4: null };
  const asn = headers.get("cloudfront-viewer-asn") ?? "";
  const ja4 = headers.get("cloudfront-viewer-ja4-fingerprint") ?? "";
  return { asn: ASN_RE.test(asn) ? asn : null, ja4: JA4_RE.test(ja4) ? ja4 : null };
}

/** A visitor id from random bytes (crypto.getRandomValues in the browser), base64url without padding. */
export function newVisitorId(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

type IdStorage = { getItem(key: string): string | null; setItem(key: string, value: string): void };

/**
 * The browser's stored visitor id, or a new one stored in its place. Blocked
 * storage (private modes, some in-app browsers) still gets an id, for this
 * page load only: that visitor is counted once per load rather than not at all.
 */
export function visitorIdFrom(storage: IdStorage | null, makeId: () => string): string {
  try {
    const stored = storage?.getItem(VISITOR_ID_KEY);
    if (stored && VISITOR_ID_RE.test(stored)) return stored;
  } catch {
    /* storage blocked: fall through to a fresh id */
  }
  const id = makeId();
  try {
    storage?.setItem(VISITOR_ID_KEY, id);
  } catch {
    /* cannot keep it; this load still counts */
  }
  return id;
}
