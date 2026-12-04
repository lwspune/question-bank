import { describe, it, expect, vi } from "vitest";
import { ORIGIN_VERIFY_HEADER, guardHandler, isFromCloudFront } from "../scripts/aws/originGuard";

/**
 * AWS production (Step 2, owner 2026-12-03): the server's Lambda function URL is public, so anyone
 * who finds it could skip CloudFront, send their own CloudFront-Viewer-Country (a cheaper price) and
 * CloudFront-Viewer-Address (dodge every rate limit), and skip the cache. CloudFront adds a secret
 * header to every request it forwards; the server refuses anything without it, before Next runs.
 * (AWS's own lock, OAC, would make every POST body carry a hash: webhooks and forms would break.)
 */
const SECRET = "s3cr3t-value-0123456789abcdef";

describe("isFromCloudFront", () => {
  it("accepts the exact secret, header name in any case", () => {
    expect(isFromCloudFront({ [ORIGIN_VERIFY_HEADER]: SECRET }, SECRET)).toBe(true);
    expect(isFromCloudFront({ "X-Origin-Verify": SECRET }, SECRET)).toBe(true);
  });

  it("refuses a missing, empty or wrong header", () => {
    expect(isFromCloudFront({}, SECRET)).toBe(false);
    expect(isFromCloudFront({ [ORIGIN_VERIFY_HEADER]: "" }, SECRET)).toBe(false);
    expect(isFromCloudFront({ [ORIGIN_VERIFY_HEADER]: SECRET.slice(0, -1) }, SECRET)).toBe(false);
    expect(isFromCloudFront({ [ORIGIN_VERIFY_HEADER]: `${SECRET}x` }, SECRET)).toBe(false);
  });

  it("fails closed when the server has no secret set: a missing setting never opens the door", () => {
    expect(isFromCloudFront({ [ORIGIN_VERIFY_HEADER]: "" }, undefined)).toBe(false);
    expect(isFromCloudFront({ [ORIGIN_VERIFY_HEADER]: "anything" }, "")).toBe(false);
    expect(isFromCloudFront({}, "short")).toBe(false);
  });
});

describe("guardHandler", () => {
  function streamCreator() {
    const written: string[] = [];
    const prelude = vi.fn();
    return {
      written,
      prelude,
      creator: {
        writeHeaders: (p: unknown) => {
          prelude(p);
          return { end: (s: string) => written.push(s) };
        },
      },
    };
  }

  it("passes a CloudFront request through to Next untouched", async () => {
    const next = vi.fn(async () => ({ ok: true }));
    const event = { headers: { [ORIGIN_VERIFY_HEADER]: SECRET }, url: "/" };
    const options = { streamCreator: streamCreator().creator };
    await expect(guardHandler(next, () => SECRET)(event, options)).resolves.toEqual({ ok: true });
    expect(next).toHaveBeenCalledWith(event, options);
  });

  it("answers 403 itself, never calling Next, for a request that skipped CloudFront", async () => {
    const next = vi.fn();
    const s = streamCreator();
    const res = await guardHandler(next, () => SECRET)({ headers: {}, url: "/pricing" }, { streamCreator: s.creator });
    expect(next).not.toHaveBeenCalled();
    expect(s.prelude).toHaveBeenCalledWith(
      expect.objectContaining({ statusCode: 403, headers: expect.objectContaining({ "cache-control": "no-store" }) })
    );
    expect(s.written).toEqual(["Forbidden"]);
    expect(res).toMatchObject({ statusCode: 403 });
  });
});
