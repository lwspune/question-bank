/**
 * Is this request path inside the Cloudflare Worker's private content folder (/_content/)?
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 5; spec tests/cloudflare-content-guard.test.ts.)
 *
 * The notes and gallery content files ship as the Worker's static assets under /_content/<set>/,
 * read by the site's server through the ASSETS binding (src/lib/notes/contentRead.ts). They are
 * not pages: scripts/deploy/worker-entry.mjs answers 404 to the public for any path this names.
 *
 * Decodes before comparing, folds case and doubled slashes, and when a path cannot be decoded,
 * still recognises an encoded underscore or slash: a path this cannot read is judged on what it
 * plainly says, so "/%5Fcontent/<broken>" stays private.
 *
 * No imports: the Worker's entry bundles this file.
 */
export function isPrivateContentPath(pathname: string): boolean {
  let p: string;
  try {
    p = decodeURIComponent(pathname);
  } catch {
    p = pathname.replace(/%5f/gi, "_").replace(/%2f/gi, "/");
  }
  p = p.toLowerCase().replace(/\/{2,}/g, "/");
  return p === "/_content" || p.startsWith("/_content/");
}
