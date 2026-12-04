import type { ActivityEvent } from "@/lib/activity/events";

/** The header Vercel's edge sets on every request: ISO 3166-1 alpha-2. */
export const COUNTRY_HEADER = "x-vercel-ip-country";

/**
 * The header Cloudflare sets on every request, same format (CLOUDFLARE_MOVE_SPEC.md Phase 3).
 * Read instead of Vercel's only when the Worker's own config says HOST_PLATFORM=cloudflare.
 */
export const CF_COUNTRY_HEADER = "cf-ipcountry";

/**
 * The header CloudFront sets on every request it forwards (AWS move, 2026-12-03), same format.
 * Read instead of Vercel's only when the Lambda's own settings say HOST_PLATFORM=aws.
 */
export const AWS_COUNTRY_HEADER = "cloudfront-viewer-country";

/** Cloudflare's two-letter codes that name no country: XX unknown, T1 Tor. */
const NOT_A_COUNTRY = new Set(["XX", "T1"]);

/**
 * The visitor's country, or null. Null is normal: the header is absent in
 * local dev. Anything but two letters is refused here, so migration 0142's
 * CHECK is never what catches it.
 *
 * Exactly ONE header is read: the one the host itself sets. A visitor can send
 * any header with a request, and the country picks the price at checkout, so a
 * header the host does not overwrite must never be trusted. Vercel's by default
 * (Vercel, local dev, tests); Cloudflare's when `HOST_PLATFORM` is "cloudflare",
 * which only the Worker's wrangler.jsonc `vars` set; CloudFront's when it is "aws",
 * which only the Lambda's settings set.
 */
export function readCountry(
  headers: Pick<Headers, "get">,
  env: Record<string, string | undefined> = process.env
): string | null {
  const name =
    env.HOST_PLATFORM === "cloudflare"
      ? CF_COUNTRY_HEADER
      : env.HOST_PLATFORM === "aws"
        ? AWS_COUNTRY_HEADER
        : COUNTRY_HEADER;
  const v = headers.get(name)?.trim().toUpperCase();
  return v && /^[A-Z]{2}$/.test(v) && !NOT_A_COUNTRY.has(v) ? v : null;
}

/**
 * The event with `country` added to its metadata. Stamped on the server, after
 * the client's event is parsed, so a browser can never supply its own.
 */
export function withCountry(event: ActivityEvent, country: string | null): ActivityEvent {
  if (!country) return event;
  return { ...event, metadata: { ...event.metadata, country } };
}

/**
 * When the deploy that started recording country went live (migration 0142).
 * It landed between 15:40 and 16:00 UTC on 9 Oct 2026; accounts made before
 * it have no country, so /dashboard/growth counts from here and never reports
 * them as "not recorded".
 */
export const COUNTRY_RECORDED_SINCE = "2026-10-09T16:00:00Z";

const REGION_NAMES = new Intl.DisplayNames(["en"], { type: "region" });

/**
 * The English name for a two-letter code, or the code itself when Intl does
 * not know it. Intl answers an unassigned code with the code ("XX") or with
 * "Unknown Region" ("ZZ"); both come back as the code, never a made-up name.
 */
export function countryName(code: string): string {
  let name: string | undefined;
  try {
    name = REGION_NAMES.of(code);
  } catch {
    return code;
  }
  return !name || name === code || name === "Unknown Region" ? code : name;
}
