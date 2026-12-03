/**
 * readCountry: the visitor's country as Vercel's edge reports it, in the
 * `x-vercel-ip-country` request header (ISO 3166-1 alpha-2, e.g. "IN").
 * Absent locally and on any non-Vercel host, so "no country" is a normal
 * answer, never an error. Anything that is not two letters is refused, so
 * the column's CHECK can never be the thing that catches it.
 *
 * withCountry: stamps that country onto a paywall_event's metadata, on the
 * server, so a browser can never supply its own.
 */
import { describe, it, expect } from "vitest";
import { COUNTRY_RECORDED_SINCE, countryName, readCountry, withCountry } from "@/lib/acquisition/country";
import { paywallEvent } from "@/lib/activity/clientEvents";

const headers = (v?: string) => new Headers(v === undefined ? {} : { "x-vercel-ip-country": v });

describe("readCountry", () => {
  it("returns the two-letter code Vercel sends", () => {
    expect(readCountry(headers("IN"))).toBe("IN");
    expect(readCountry(headers("KE"))).toBe("KE");
  });

  it("upper-cases and trims a code that is otherwise valid", () => {
    expect(readCountry(headers(" in "))).toBe("IN");
  });

  it("returns null when the header is missing (local dev, non-Vercel hosts)", () => {
    expect(readCountry(headers())).toBeNull();
  });

  it("returns null for anything that is not exactly two letters", () => {
    for (const bad of ["", "I", "IND", "1N", "I-", "<script>", "India"]) {
      expect(readCountry(headers(bad))).toBeNull();
    }
  });
  // Cloudflare (CLOUDFLARE_MOVE_SPEC.md Phase 3): the same code arrives as `cf-ipcountry`.
  // Only the header the HOST sets can be trusted: a visitor can send any header with a request,
  // and the country picks the price at checkout. So exactly one header is read: Vercel's by
  // default (Vercel, local dev, tests: today's behaviour), Cloudflare's only when the Worker's
  // own config says HOST_PLATFORM=cloudflare (wrangler.jsonc `vars`, not settable by a visitor).
  const both = (cf: string, vercel: string) => new Headers({ "cf-ipcountry": cf, "x-vercel-ip-country": vercel });
  const onCloudflare = { HOST_PLATFORM: "cloudflare" };

  it("by default reads Vercel's header and ignores a cf-ipcountry a visitor sent", () => {
    expect(readCountry(both("AE", "IN"), {})).toBe("IN");
    expect(readCountry(new Headers({ "cf-ipcountry": "AE" }), {})).toBeNull();
  });

  it("on Cloudflare reads cf-ipcountry and ignores an x-vercel-ip-country a visitor sent", () => {
    expect(readCountry(both("AE", "IN"), onCloudflare)).toBe("AE");
    expect(readCountry(new Headers({ "x-vercel-ip-country": "IN" }), onCloudflare)).toBeNull();
    expect(readCountry(new Headers({ "cf-ipcountry": " in " }), onCloudflare)).toBe("IN");
  });

  it("returns null for Cloudflare's no-country codes: XX (unknown) and T1 (Tor)", () => {
    for (const code of ["XX", "T1", "xx"]) {
      expect(readCountry(new Headers({ "cf-ipcountry": code }), onCloudflare)).toBeNull();
    }
  });

  // AWS (CloudFront in front of Lambda): CloudFront sets CloudFront-Viewer-Country and overwrites
  // one a visitor sends. HOST_PLATFORM=aws is a Lambda setting, not settable by a visitor.
  const onAws = { HOST_PLATFORM: "aws" };
  const all = new Headers({ "cloudfront-viewer-country": "SA", "cf-ipcountry": "AE", "x-vercel-ip-country": "IN" });

  it("on AWS reads CloudFront-Viewer-Country and ignores the other hosts' headers", () => {
    expect(readCountry(all, onAws)).toBe("SA");
    expect(readCountry(new Headers({ "CloudFront-Viewer-Country": " us " }), onAws)).toBe("US");
    expect(readCountry(new Headers({ "x-vercel-ip-country": "IN", "cf-ipcountry": "AE" }), onAws)).toBeNull();
  });

  it("off AWS ignores a CloudFront-Viewer-Country a visitor sent", () => {
    expect(readCountry(new Headers({ "cloudfront-viewer-country": "SA" }), {})).toBeNull();
    expect(readCountry(new Headers({ "cloudfront-viewer-country": "SA" }), onCloudflare)).toBeNull();
  });
});

describe("withCountry", () => {
  it("adds the country to the event's metadata, keeping what was there", () => {
    const e = withCountry(paywallEvent("checkout_opened", "pricing", "mock-pass-6m"), "IN");
    expect(e.metadata).toEqual({ step: "checkout_opened", gate: "pricing", country: "IN" });
    expect(e.refId).toBe("mock-pass-6m");
  });

  it("leaves the event untouched when there is no country", () => {
    const before = paywallEvent("checkout_dismissed", "pricing");
    expect(withCountry(before, null)).toEqual(before);
  });

  it("does not mutate the event it was given", () => {
    const before = paywallEvent("checkout_opened", "teacher");
    withCountry(before, "IN");
    expect(before.metadata).toEqual({ step: "checkout_opened", gate: "teacher" });
  });
});

describe("countryName", () => {
  it("names a country from its two-letter code", () => {
    expect(countryName("IN")).toBe("India");
    expect(countryName("AE")).toBe("United Arab Emirates");
  });

  // Intl answers an unassigned code with the code itself ("XX") or with
  // "Unknown Region" ("ZZ"). Both mean "we do not know this one", and the
  // dashboard should show the raw code rather than a made-up name.
  it("returns the code itself for a code Intl does not know", () => {
    expect(countryName("XX")).toBe("XX");
    expect(countryName("ZZ")).toBe("ZZ");
  });
});

describe("COUNTRY_RECORDED_SINCE", () => {
  // The deploy that started recording landed between 15:40 and 16:00 UTC on
  // 9 Oct; accounts made before it have no country and must not be counted
  // as "not recorded" on /dashboard/growth.
  it("is the moment recording went live, as an ISO timestamp", () => {
    expect(new Date(COUNTRY_RECORDED_SINCE).toISOString()).toBe("2026-10-09T16:00:00.000Z");
  });
});
