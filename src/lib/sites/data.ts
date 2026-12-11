/**
 * data.pyqvault.com: the data API for partner companies (2026-12-11; the
 * contract is the partner guide, https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX).
 *
 * The host serves /v1/... from the API routes under /api/data/v1, and nothing
 * else yet (the partner portal comes later); every other path answers the
 * API's own 404. The routes answer only here (or locally), so each has one
 * address. Decided from the PATH and the HOST HEADER in the middleware, like
 * lib/sites/teacher.ts.
 *
 * ON AWS the name also needs the certificate, CloudFront and DNS steps in
 * scripts/aws/README.md ("Adding a domain").
 */
import type { HostDecision } from "@/lib/sites/intl";

export const DATA_ORIGIN = "https://data.pyqvault.com";

const DATA_HOSTNAME = new URL(DATA_ORIGIN).hostname;
/** Local development: browsers resolve any *.localhost name to this machine. */
const LOCAL_DATA_HOSTNAME = "data.localhost";
const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1"]);

/** Where the API routes live in the app tree. */
export const DATA_API_TREE = "/api/data";

function hostname(host: string | null | undefined): string {
  return (host ?? "").trim().toLowerCase().split(":")[0] ?? "";
}

export function isDataHost(host: string | null | undefined): boolean {
  const name = hostname(host);
  return name === DATA_HOSTNAME || name === LOCAL_DATA_HOSTNAME;
}

/** Whether an API route may answer a request that came to this host. */
export function isDataApiRequestHost(host: string | null | undefined): boolean {
  return isDataHost(host) || LOCAL_HOSTNAMES.has(hostname(host));
}

export function dataHostDecision(pathname: string, search: string): HostDecision {
  if (pathname === "/v1" || pathname.startsWith("/v1/")) {
    return { kind: "rewrite", path: `${DATA_API_TREE}${pathname}${search}` };
  }
  return { kind: "rewrite", path: `${DATA_API_TREE}/not-found` };
}
