// How the site runs on Cloudflare Workers through the OpenNext adapter (CLOUDFLARE_MOVE_SPEC.md).
// Vercel ignores this file; it is read only by `opennextjs-cloudflare build`.
//
// The three caches, each backed by a binding in wrangler.jsonc:
// - incrementalCache (R2): the stored copies of cached pages and `unstable_cache` data, the job
//   Vercel's ISR cache does today.
// - tagCache (D1): when each cache tag was last invalidated, so `revalidateTag` from a
//   superadmin edit refreshes every page that carries the tag.
// - queue (Durable Object): background regeneration of a page past its `revalidate` time,
//   one at a time per page, so a popular page is not rebuilt by every visitor at once.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";

export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  tagCache: d1NextTagCache,
  queue: doQueue,
});
