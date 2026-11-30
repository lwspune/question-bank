// The Cloudflare Worker's entry (wrangler.jsonc "main"; CLOUDFLARE_MOVE_SPEC.md Phase 2, step 5).
// It is OpenNext's Worker with one guard in front.
//
// The notes and gallery content files ship as static assets under /_content/ and the site's own
// server reads them through the ASSETS binding (src/lib/notes/contentRead.ts). They are not pages.
// wrangler.jsonc routes /_content/* to the Worker first, and OpenNext's asset resolver would then
// serve them to anyone who asks, so this answers 404 to the public first. The ASSETS binding does
// not pass through here, so the server's own reads are unaffected.
import inner from "../../.open-next/worker.js";
import { isPrivateContentPath } from "../lib/cloudflareContentGuard";

// Durable Object classes OpenNext's Worker exports (wrangler.jsonc "durable_objects").
export * from "../../.open-next/worker.js";

export default {
  ...inner,
  async fetch(request, env, ctx) {
    if (isPrivateContentPath(new URL(request.url).pathname)) {
      return new Response("Not found", { status: 404, headers: { "content-type": "text/plain", "x-robots-tag": "noindex" } });
    }
    return inner.fetch(request, env, ctx);
  },
};
