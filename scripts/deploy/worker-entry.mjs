// The Cloudflare Worker's entry (wrangler.jsonc "main"; CLOUDFLARE_MOVE_SPEC.md Phase 2, step 5).
// It is OpenNext's Worker with two guards in front.
//
// 1. Private content. The notes and gallery content files ship as static assets under /_content/
//    and the site's own server reads them through the ASSETS binding (src/lib/notes/contentRead.ts).
//    They are not pages. wrangler.jsonc routes /_content/* to the Worker first, and OpenNext's
//    asset resolver would then serve them to anyone who asks, so this answers 404 to the public
//    first. The ASSETS binding does not pass through here, so the server's own reads are unaffected.
// 2. No indexing off the real domains (Step C0). Every answer from a host that is not
//    www.pyqvault.com, pyqvault.com or intl.pyqvault.com carries `X-Robots-Tag: noindex, nofollow`,
//    so a test address (workers.dev, cf.pyqvault.com, any later one) is never indexed as a copy of
//    the site. next.config.mjs's older rule covered workers.dev alone.
import inner from "../../.open-next/worker.js";
import { isPrivateContentPath } from "../lib/cloudflareContentGuard";
import { isProductionHost } from "../lib/cloudflareHostGuard";

// Durable Object classes OpenNext's Worker exports (wrangler.jsonc "durable_objects").
export * from "../../.open-next/worker.js";

const worker = {
  ...inner,
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (isPrivateContentPath(url.pathname)) {
      return new Response("Not found", { status: 404, headers: { "content-type": "text/plain", "x-robots-tag": "noindex" } });
    }
    const res = await inner.fetch(request, env, ctx);
    if (isProductionHost(url.host)) return res;
    const out = new Response(res.body, res);
    out.headers.set("x-robots-tag", "noindex, nofollow");
    return out;
  },
};

export default worker;
