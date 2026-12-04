import { describe, it, expect } from "vitest";
import { getClientIp } from "@/lib/http";

/**
 * The visitor's IP keys every anonymous rate-limit bucket (export, quiz, V, contact, score
 * calculators). Only a header the HOST sets can be trusted, the same rule as readCountry:
 *
 * - Vercel (default) overwrites x-forwarded-for with the visitor's address, so its first entry is real.
 * - CloudFront (HOST_PLATFORM=aws, a Lambda setting) APPENDS to an x-forwarded-for the visitor sent,
 *   so its first entry is whatever the visitor wrote: a fresh fake IP per request would never hit
 *   a limit. CloudFront-Viewer-Address ("ip:port") is set by CloudFront itself, so on AWS it is
 *   the only header read.
 */
const req = (h: Record<string, string>) => ({ headers: new Headers(h) });
const onAws = { HOST_PLATFORM: "aws" };

describe("getClientIp off AWS (Vercel, local, tests)", () => {
  it("takes the first x-forwarded-for entry, then x-real-ip, then unknown", () => {
    expect(getClientIp(req({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }), {})).toBe("203.0.113.7");
    expect(getClientIp(req({ "x-real-ip": " 203.0.113.8 " }), {})).toBe("203.0.113.8");
    expect(getClientIp(req({}), {})).toBe("unknown");
  });

  it("ignores a CloudFront-Viewer-Address a visitor sent", () => {
    expect(getClientIp(req({ "cloudfront-viewer-address": "1.2.3.4:5", "x-forwarded-for": "203.0.113.7" }), {})).toBe(
      "203.0.113.7"
    );
  });
});

describe("getClientIp on AWS", () => {
  it("reads CloudFront-Viewer-Address and drops the port (IPv4)", () => {
    expect(getClientIp(req({ "CloudFront-Viewer-Address": "198.51.100.10:46532" }), onAws)).toBe("198.51.100.10");
  });

  it("never trusts x-forwarded-for or x-real-ip, which a visitor can write", () => {
    const h = { "cloudfront-viewer-address": "198.51.100.10:46532", "x-forwarded-for": "6.6.6.6, 198.51.100.10" };
    expect(getClientIp(req(h), onAws)).toBe("198.51.100.10");
    expect(getClientIp(req({ "x-forwarded-for": "6.6.6.6", "x-real-ip": "6.6.6.6" }), onAws)).toBe("unknown");
  });

  it("drops the port from an IPv6 address, bracketed or bare", () => {
    expect(getClientIp(req({ "cloudfront-viewer-address": "[2001:db8::1]:46532" }), onAws)).toBe("2001:db8::1");
    expect(getClientIp(req({ "cloudfront-viewer-address": "2001:db8:85a3::8a2e:370:7334:46532" }), onAws)).toBe(
      "2001:db8:85a3::8a2e:370:7334"
    );
  });

  it("keeps an address that carries no port", () => {
    expect(getClientIp(req({ "cloudfront-viewer-address": "198.51.100.10" }), onAws)).toBe("198.51.100.10");
  });

  it("is unknown for an empty header", () => {
    expect(getClientIp(req({ "cloudfront-viewer-address": "  " }), onAws)).toBe("unknown");
  });
});
