import { cleanPath, isCountedPath, newVisitorId, visitorIdFrom } from "./siteEvents";
import { isLikelyBot } from "./botFilter";
import { parseAcquisition } from "@/lib/acquisition/source";
import type { FunnelProps } from "./funnelEvents";

/**
 * Browser sender for the visitor counter (/api/v, migration 0318). Every rule
 * worth testing lives in the pure core (siteEvents.ts); this only gathers what
 * the browser knows and posts it.
 *
 * BEST EFFORT, like every ping here: a lost count never surfaces to a visitor
 * and never breaks the page. sendBeacon first (it survives the tab closing and
 * a string body goes as text/plain, so no CORS preflight), fetch with keepalive
 * when the browser refuses it. Spec: tests/site-beacon.test.ts.
 */

const ENDPOINT = "/api/v";

/** Where the visitor came from, sent with the first page view of a page load only. */
export type Arrival = {
  source: string;
  medium: string;
  campaign: string | null;
  referrerHost: string | null;
};

let cachedId: string | null = null;

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function visitorId(): string {
  if (!cachedId) {
    cachedId = visitorIdFrom(storage(), () => newVisitorId(crypto.getRandomValues(new Uint8Array(16))));
  }
  return cachedId;
}

/** The visitor counter's browser id (qb_vid), also the signed-out key of a Step by step answer (0374); null if it cannot be made. */
export function siteVisitorId(): string | null {
  try {
    return visitorId();
  } catch {
    return null;
  }
}

/** The arrival this page load records: the same parser the sign-up attribution uses. */
export function arrivalFromLocation(): Arrival | null {
  try {
    const acq = parseAcquisition({
      url: window.location.href,
      referrer: document.referrer || null,
      selfHost: window.location.hostname,
    });
    return acq ? { source: acq.source, medium: acq.medium, campaign: acq.campaign, referrerHost: acq.referrerHost } : null;
  } catch {
    return null;
  }
}

/** Send one page view or funnel event for the current page. */
export function sendSiteEvent(event: string, props?: FunnelProps | null, arrival?: Arrival | null): void {
  try {
    if (typeof window === "undefined") return;
    const path = cleanPath(window.location.pathname);
    if (!path || !isCountedPath(path)) return;
    if (isLikelyBot(navigator.userAgent, navigator.webdriver)) return;

    const body: Record<string, unknown> = { v: visitorId(), e: event, p: path };
    if (props && Object.keys(props).length > 0) body.pr = props;
    if (arrival) {
      body.a = { s: arrival.source, m: arrival.medium, c: arrival.campaign, r: arrival.referrerHost };
    }
    const json = JSON.stringify(body);

    if (typeof navigator.sendBeacon === "function" && navigator.sendBeacon(ENDPOINT, json)) return;
    void fetch(ENDPOINT, {
      method: "POST",
      body: json,
      keepalive: true,
      headers: { "content-type": "text/plain;charset=UTF-8" },
    }).catch(() => {});
  } catch {
    /* ad blocker, private mode, offline: a lost count is not an error */
  }
}
