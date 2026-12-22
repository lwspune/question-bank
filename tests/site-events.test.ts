import { describe, it, expect } from "vitest";
import {
  PAGE_VIEW,
  classifyDevice,
  siteOf,
  cleanPath,
  isCountedPath,
  parseSiteEventBody,
  toSiteEventRow,
  readEdgeFingerprint,
  newVisitorId,
  visitorIdFrom,
  VISITOR_ID_RE,
} from "@/lib/analytics/siteEvents";

/**
 * Spec for the visitor counter's pure core (lib/analytics/siteEvents.ts): what a
 * browser may send to /api/v and what row it becomes. The database repeats the
 * size rules as CHECKs (migration site_events); these tests are the first line.
 */

const VID = "abcdefghijklmnopqrstuv"; // 22 chars, base64url alphabet
const JA4 = "t13d1516h2_8daaf6152771_02713d6af862";

describe("classifyDevice", () => {
  it("names phones, tablets and desktops from the user agent", () => {
    expect(
      classifyDevice(
        "Mozilla/5.0 (Linux; Android 14; SM-A146B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36"
      )
    ).toBe("phone");
    expect(classifyDevice("Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148")).toBe(
      "phone"
    );
    expect(classifyDevice("Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148")).toBe("tablet");
    // An Android tablet carries no "Mobile" token.
    expect(classifyDevice("Mozilla/5.0 (Linux; Android 13; SM-X200) AppleWebKit/537.36 Chrome/131.0 Safari/537.36")).toBe(
      "tablet"
    );
    expect(classifyDevice("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36")).toBe(
      "desktop"
    );
  });

  it("falls back to desktop for a missing user agent", () => {
    expect(classifyDevice(null)).toBe("desktop");
    expect(classifyDevice("")).toBe("desktop");
  });
});

describe("siteOf", () => {
  it("tells www from intl, ignoring a port and case", () => {
    expect(siteOf("www.pyqvault.com")).toBe("www");
    expect(siteOf("pyqvault.com")).toBe("www");
    expect(siteOf("INTL.pyqvault.com")).toBe("intl");
    expect(siteOf("localhost:3000")).toBe("other");
    expect(siteOf(null)).toBe("other");
  });
});

describe("cleanPath", () => {
  it("keeps the path and drops the query string and hash", () => {
    expect(cleanPath("/browse?exam=nda&q=my+name")).toBe("/browse");
    expect(cleanPath("/notes/nda#top")).toBe("/notes/nda");
  });

  it("refuses anything that is not a site path", () => {
    expect(cleanPath("https://evil.example/x")).toBeNull();
    expect(cleanPath("browse")).toBeNull();
    expect(cleanPath("")).toBeNull();
    expect(cleanPath(42)).toBeNull();
    expect(cleanPath(undefined)).toBeNull();
  });

  it("caps a long path at 200 characters", () => {
    const long = "/" + "a".repeat(400);
    expect(cleanPath(long)).toHaveLength(200);
  });
});

describe("isCountedPath", () => {
  it("leaves staff pages out, by segment", () => {
    expect(isCountedPath("/dashboard")).toBe(false);
    expect(isCountedPath("/dashboard/growth")).toBe(false);
    expect(isCountedPath("/superadmin")).toBe(false);
    expect(isCountedPath("/account")).toBe(false); // the Clarity rule: never a recording or a count there
    expect(isCountedPath("/accounting-notes")).toBe(true);
    expect(isCountedPath("/browse")).toBe(true);
    expect(isCountedPath("/")).toBe(true);
  });
});

describe("parseSiteEventBody", () => {
  const base = { v: VID, e: PAGE_VIEW, p: "/browse" };

  it("accepts a plain page view", () => {
    const r = parseSiteEventBody(base);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value).toMatchObject({ visitorId: VID, event: "page_view", path: "/browse", props: null, source: null });
  });

  it("accepts a page view with where it came from", () => {
    const r = parseSiteEventBody({
      ...base,
      a: { s: "chatgpt.com", m: "referral", c: "launch", r: "chatgpt.com" },
    });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value).toMatchObject({ source: "chatgpt.com", medium: "referral", campaign: "launch", referrerHost: "chatgpt.com" });
  });

  it("clips over-long source fields rather than refusing the view", () => {
    const r = parseSiteEventBody({ ...base, a: { s: "x".repeat(300), m: "y".repeat(300), r: "z".repeat(300) } });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.source).toHaveLength(64);
    expect(r.value.medium).toHaveLength(64);
    expect(r.value.referrerHost).toHaveLength(100);
  });

  it("accepts a funnel event with its properties", () => {
    const r = parseSiteEventBody({ v: VID, e: "reveal_wall_hit", p: "/browse", pr: { surface: "bank", exam: "NDA" } });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.event).toBe("reveal_wall_hit");
    expect(r.value.props).toEqual({ surface: "bank", exam: "NDA" });
  });

  it("refuses an unknown event name", () => {
    expect(parseSiteEventBody({ ...base, e: "drop_table" }).ok).toBe(false);
  });

  it("refuses properties on a page view and bad funnel properties", () => {
    expect(parseSiteEventBody({ ...base, pr: { a: 1 } }).ok).toBe(false);
    // three properties: over the funnel cap
    expect(parseSiteEventBody({ v: VID, e: "reveal_wall_hit", p: "/", pr: { a: 1, b: 2, c: 3 } }).ok).toBe(false);
    // nested object
    expect(parseSiteEventBody({ v: VID, e: "reveal_wall_hit", p: "/", pr: { a: { b: 1 } } }).ok).toBe(false);
  });

  it("refuses a malformed visitor id or path", () => {
    expect(parseSiteEventBody({ ...base, v: "short" }).ok).toBe(false);
    expect(parseSiteEventBody({ ...base, v: "has spaces in it and more" }).ok).toBe(false);
    expect(parseSiteEventBody({ ...base, p: "https://x.example/" }).ok).toBe(false);
  });

  it("refuses a staff page", () => {
    expect(parseSiteEventBody({ ...base, p: "/dashboard/growth" }).ok).toBe(false);
  });

  it("refuses something that is not an object", () => {
    expect(parseSiteEventBody(null).ok).toBe(false);
    expect(parseSiteEventBody("page_view").ok).toBe(false);
    expect(parseSiteEventBody([base]).ok).toBe(false);
  });
});

describe("toSiteEventRow", () => {
  it("adds what only the server knows", () => {
    const r = parseSiteEventBody({ v: VID, e: PAGE_VIEW, p: "/browse" });
    if (!r.ok) throw new Error(r.error);
    const row = toSiteEventRow(r.value, { country: "IN", device: "phone", site: "www", userId: null });
    expect(row).toMatchObject({ asn: null, ja4: null });
    const fp = toSiteEventRow(r.value, { country: "US", device: "desktop", site: "www", userId: null, asn: "14061", ja4: JA4 });
    expect(fp).toMatchObject({ asn: "14061", ja4: JA4 });
    expect(row).toEqual({
      visitor_id: VID,
      event: "page_view",
      path: "/browse",
      props: null,
      source: null,
      medium: null,
      campaign: null,
      referrer_host: null,
      country: "IN",
      device: "phone",
      site: "www",
      user_id: null,
      asn: null,
      ja4: null,
    });
  });
});

describe("readEdgeFingerprint", () => {
  const aws = { HOST_PLATFORM: "aws" };
  const headers = (h: Record<string, string>) => new Headers(h);

  it("reads CloudFront's network and TLS fingerprint on AWS", () => {
    expect(
      readEdgeFingerprint(headers({ "cloudfront-viewer-asn": "14061", "cloudfront-viewer-ja4-fingerprint": JA4 }), aws)
    ).toEqual({ asn: "14061", ja4: JA4 });
  });

  it("trusts them nowhere else: anyone can send a header CloudFront does not overwrite", () => {
    const h = headers({ "cloudfront-viewer-asn": "14061", "cloudfront-viewer-ja4-fingerprint": JA4 });
    expect(readEdgeFingerprint(h, {})).toEqual({ asn: null, ja4: null });
    expect(readEdgeFingerprint(h, { HOST_PLATFORM: "cloudflare" })).toEqual({ asn: null, ja4: null });
  });

  it("drops anything not in the database's format", () => {
    for (const asn of ["AS14061", "0", "-1", "12345678901", "14 061", "14061;drop"]) {
      expect(readEdgeFingerprint(headers({ "cloudfront-viewer-asn": asn }), aws).asn, asn).toBeNull();
    }
    for (const ja4 of ["T13D1516H2_8DAAF6152771_02713D6AF862", "t13d1516h2_8daaf6152771", "x".repeat(36), ""]) {
      expect(readEdgeFingerprint(headers({ "cloudfront-viewer-ja4-fingerprint": ja4 }), aws).ja4, ja4).toBeNull();
    }
  });

  it("is null when CloudFront sent nothing", () => {
    expect(readEdgeFingerprint(headers({}), aws)).toEqual({ asn: null, ja4: null });
  });
});

describe("visitor ids", () => {
  it("makes a 22-character url-safe id from 16 random bytes", () => {
    const id = newVisitorId(new Uint8Array(16).fill(255));
    expect(id).toHaveLength(22);
    expect(VISITOR_ID_RE.test(id)).toBe(true);
  });

  it("keeps the stored id and stores a new one when there is none", () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    };
    const first = visitorIdFrom(storage, () => VID);
    expect(first).toBe(VID);
    const again = visitorIdFrom(storage, () => "zzzzzzzzzzzzzzzzzzzzzz");
    expect(again).toBe(VID);
  });

  it("replaces a stored id that is not a valid one", () => {
    const store = new Map<string, string>([["qb_vid", "<script>"]]);
    const storage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    };
    expect(visitorIdFrom(storage, () => VID)).toBe(VID);
    expect(store.get("qb_vid")).toBe(VID);
  });

  it("still returns an id when storage is blocked", () => {
    const blocked = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => {
        throw new Error("denied");
      },
    };
    expect(visitorIdFrom(blocked, () => VID)).toBe(VID);
    expect(visitorIdFrom(null, () => VID)).toBe(VID);
  });
});
