// The server refuses any request that did not come through CloudFront (AWS production, Step 2,
// owner 2026-12-03). The Lambda function URL is public: without this, anyone who found it could send
// their own CloudFront-Viewer-Country (a cheaper price at checkout) or CloudFront-Viewer-Address
// (a fresh IP per request, so no rate limit ever fires) and skip the cache entirely.
//
// CloudFront adds ORIGIN_VERIFY_HEADER (a secret, a stack parameter) to every request it forwards;
// the server's ORIGIN_VERIFY_SECRET setting holds the same value. AWS's own lock for function URLs
// (OAC) was not used: with it every POST must carry a hash of its body, which webhooks and forms
// do not send.
import { timingSafeEqual } from "node:crypto";

export const ORIGIN_VERIFY_HEADER = "x-origin-verify";

/** Shorter than this, a secret is treated as unset. The deploy makes a 48-character one. */
const MIN_SECRET_LENGTH = 16;

/** True only for the exact secret. No secret on the server means nothing passes (fail closed). */
export function isFromCloudFront(headers: Record<string, string | undefined>, secret: string | undefined): boolean {
  if (!secret || secret.length < MIN_SECRET_LENGTH) return false;
  const key = Object.keys(headers).find((k) => k.toLowerCase() === ORIGIN_VERIFY_HEADER);
  const given = key ? headers[key] ?? "" : "";
  const a = Buffer.from(given);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

type StreamCreator = { writeHeaders: (prelude: { statusCode: number; headers: Record<string, string>; cookies: string[] }) => { end: (s: string) => void } };
type Handler<E, O, R> = (event: E, options: O) => Promise<R>;

/**
 * Wraps OpenNext's request handler: a request without the secret gets a plain 403, written straight
 * to the response stream, and Next never runs.
 */
export function guardHandler<E extends { headers: Record<string, string | undefined> }, O extends { streamCreator?: StreamCreator }, R>(
  next: Handler<E, O, R>,
  secret: () => string | undefined = () => process.env.ORIGIN_VERIFY_SECRET
): Handler<E, O, R | { statusCode: number }> {
  return async (event, options) => {
    if (isFromCloudFront(event.headers, secret())) return next(event, options);
    const res = { statusCode: 403, headers: { "content-type": "text/plain", "cache-control": "no-store" }, cookies: [] };
    options?.streamCreator?.writeHeaders(res).end("Forbidden");
    return { statusCode: 403 };
  };
}
