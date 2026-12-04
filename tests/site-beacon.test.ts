/**
 * The visitor counter's browser sender (lib/analytics/siteBeacon.ts) and its
 * layout island (components/analytics/SiteCounter.tsx).
 *
 * No DOM here, so window / navigator / localStorage / crypto are stubbed on
 * globalThis per test. The sender must: post a small JSON body to /api/v with
 * sendBeacon (fetch keepalive when sendBeacon refuses), keep one visitor id in
 * storage, send nothing from staff pages or automated browsers, and never throw.
 *
 * The island is checked by reading its source: it must not read cookies or use
 * useSearchParams(), either of which would cost every page its caching (the
 * AppHeader lesson in CLAUDE.md "Recurring pitfalls").
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

type G = Record<string, unknown>;
const g = globalThis as unknown as G;
const saved: Record<string, PropertyDescriptor | undefined> = {};
const KEYS = ["window", "navigator", "localStorage", "document", "fetch"];

let beacon: ReturnType<typeof vi.fn>;
let fetchSpy: ReturnType<typeof vi.fn>;
let store: Map<string, string>;

function setGlobal(key: string, value: unknown) {
  Object.defineProperty(g, key, { value, configurable: true, writable: true });
}

function stubBrowser(opts: { path?: string; search?: string; webdriver?: boolean; ua?: string; beaconOk?: boolean } = {}) {
  store = new Map();
  beacon = vi.fn(() => opts.beaconOk ?? true);
  fetchSpy = vi.fn(async () => new Response(null, { status: 204 }));
  const localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  };
  const location = {
    pathname: opts.path ?? "/browse",
    search: opts.search ?? "",
    hostname: "www.pyqvault.com",
    href: `https://www.pyqvault.com${opts.path ?? "/browse"}${opts.search ?? ""}`,
  };
  setGlobal("window", { location, localStorage });
  setGlobal("localStorage", localStorage);
  setGlobal("navigator", {
    userAgent: opts.ua ?? "Mozilla/5.0 (Linux; Android 14) Chrome/131.0 Mobile Safari/537.36",
    webdriver: opts.webdriver ?? false,
    sendBeacon: beacon,
  });
  setGlobal("document", { referrer: "" });
  setGlobal("fetch", fetchSpy);
}

async function load() {
  vi.resetModules();
  return import("@/lib/analytics/siteBeacon");
}

function sentBody(): Record<string, unknown> {
  const [url, body] = beacon.mock.calls[0] as [string, string];
  expect(url).toBe("/api/v");
  return JSON.parse(body);
}

beforeEach(() => {
  for (const k of KEYS) saved[k] = Object.getOwnPropertyDescriptor(g, k);
});

afterEach(() => {
  for (const k of KEYS) {
    const d = saved[k];
    if (d) Object.defineProperty(g, k, d);
    else delete g[k];
  }
});

describe("sendSiteEvent", () => {
  it("posts a page view with the path alone and a stored visitor id", async () => {
    stubBrowser({ path: "/browse", search: "?q=my+name" });
    const { sendSiteEvent } = await load();
    sendSiteEvent("page_view");
    const body = sentBody();
    expect(body.e).toBe("page_view");
    expect(body.p).toBe("/browse");
    expect(typeof body.v).toBe("string");
    expect(store.get("qb_vid")).toBe(body.v);
    expect(JSON.stringify(body)).not.toContain("my+name");
  });

  it("keeps the same visitor id across events", async () => {
    stubBrowser();
    const { sendSiteEvent } = await load();
    sendSiteEvent("page_view");
    sendSiteEvent("reveal_wall_hit", { surface: "bank" });
    const a = JSON.parse(beacon.mock.calls[0][1] as string);
    const b = JSON.parse(beacon.mock.calls[1][1] as string);
    expect(a.v).toBe(b.v);
    expect(b.pr).toEqual({ surface: "bank" });
  });

  it("adds where the visitor came from when given", async () => {
    stubBrowser();
    const { sendSiteEvent } = await load();
    sendSiteEvent("page_view", null, { source: "chatgpt.com", medium: "referral", campaign: null, referrerHost: null });
    expect(sentBody().a).toEqual({ s: "chatgpt.com", m: "referral", c: null, r: null });
  });

  it("sends nothing from a staff page", async () => {
    stubBrowser({ path: "/dashboard/growth" });
    const { sendSiteEvent } = await load();
    sendSiteEvent("page_view");
    expect(beacon).not.toHaveBeenCalled();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("sends nothing from an automated browser or a crawler", async () => {
    stubBrowser({ webdriver: true });
    (await load()).sendSiteEvent("page_view");
    stubBrowser({ ua: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" });
    (await load()).sendSiteEvent("page_view");
    expect(beacon).not.toHaveBeenCalled();
  });

  it("falls back to fetch with keepalive when sendBeacon refuses", async () => {
    stubBrowser({ beaconOk: false });
    const { sendSiteEvent } = await load();
    sendSiteEvent("page_view");
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/v");
    expect(init.keepalive).toBe(true);
    expect(init.method).toBe("POST");
  });

  it("never throws, even when sending fails", async () => {
    stubBrowser();
    beacon.mockImplementation(() => {
      throw new Error("blocked");
    });
    fetchSpy.mockImplementation(() => {
      throw new Error("offline");
    });
    const { sendSiteEvent } = await load();
    expect(() => sendSiteEvent("page_view")).not.toThrow();
  });

  it("does nothing on the server", async () => {
    delete g.window;
    const { sendSiteEvent } = await load();
    expect(() => sendSiteEvent("page_view")).not.toThrow();
  });
});

describe("arrivalFromLocation", () => {
  it("names a campaign-tagged arrival", async () => {
    stubBrowser({ path: "/notes/nda", search: "?utm_source=chatgpt.com" });
    const { arrivalFromLocation } = await load();
    expect(arrivalFromLocation()).toMatchObject({ source: "chatgpt.com" });
  });

  it("names a direct arrival", async () => {
    stubBrowser({ path: "/" });
    const { arrivalFromLocation } = await load();
    expect(arrivalFromLocation()).toMatchObject({ source: "direct", medium: "direct" });
  });
});

describe("SiteCounter island", () => {
  const src = readFileSync(join(process.cwd(), "src", "components", "analytics", "SiteCounter.tsx"), "utf8");

  it("is a client component", () => {
    expect(src.startsWith('"use client"')).toBe(true);
  });

  it("reads no cookies, no headers and no useSearchParams (each would make every page uncacheable)", () => {
    const code = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    expect(code).not.toMatch(/useSearchParams|next\/headers|cookies\(|document\.cookie/);
  });

  it("sends where the visitor came from on the first page of a load only", () => {
    expect(src).toContain("arrivalFromLocation()");
    expect(src).toMatch(/useRef\(true\)/);
  });
});
