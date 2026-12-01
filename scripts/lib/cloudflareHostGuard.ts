/**
 * Is this request's host one of the real domains? (CLOUDFLARE_MOVE_SPEC.md, Step C0; spec
 * tests/cloudflare-host-guard.test.ts.)
 *
 * scripts/deploy/worker-entry.mjs sends `X-Robots-Tag: noindex, nofollow` on every answer from a
 * host this refuses, so a test address (workers.dev today, cf.pyqvault.com next, any later one)
 * can never be indexed as a copy of the site. An allow-list, not a list of test addresses: a new
 * test address is covered without anyone remembering to add it.
 *
 * No imports: the Worker's entry bundles this file.
 */
const PRODUCTION_HOSTS = new Set(["www.pyqvault.com", "pyqvault.com", "intl.pyqvault.com"]);

export function isProductionHost(host: string | null | undefined): boolean {
  if (!host) return false;
  const bare = host.trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  return PRODUCTION_HOSTS.has(bare);
}
