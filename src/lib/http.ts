/**
 * The visitor's IP, keying the anonymous rate-limit buckets (export, public quiz, V, contact,
 * score calculators). Only a header the HOST sets is trusted, the same rule as readCountry:
 *
 * - Vercel, local dev, tests (default): Vercel overwrites x-forwarded-for, so its first entry is
 *   the visitor; then x-real-ip.
 * - AWS (`HOST_PLATFORM=aws`, a Lambda setting): CloudFront APPENDS to an x-forwarded-for the
 *   visitor sent, so that header is never read there. CloudFront-Viewer-Address ("ip:port", set by
 *   CloudFront) is the only source; a missing one is "unknown".
 */
export const AWS_VIEWER_ADDRESS_HEADER = "cloudfront-viewer-address";

export function getClientIp(
  request: { headers: Pick<Headers, "get"> },
  env: Record<string, string | undefined> = process.env
): string {
  if (env.HOST_PLATFORM === "aws") {
    return stripPort(request.headers.get(AWS_VIEWER_ADDRESS_HEADER)?.trim() ?? "") || "unknown";
  }
  const xff = request.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const xri = request.headers.get("x-real-ip");
  if (xri) return xri.trim();
  return "unknown";
}

/**
 * "198.51.100.10:46532" -> the IP. AWS documents only the IPv4 form; an IPv6 address may come
 * bracketed ("[2001:db8::1]:46532") or bare with the port as its last group, and both are handled.
 * One colon = IPv4 with a port; none = no port.
 */
function stripPort(v: string): string {
  if (v.startsWith("[")) {
    const end = v.indexOf("]");
    return end > 0 ? v.slice(1, end) : v;
  }
  const colons = v.split(":").length - 1;
  if (colons === 0) return v;
  return v.slice(0, v.lastIndexOf(":"));
}
