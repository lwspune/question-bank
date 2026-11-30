/**
 * Copies the content files into the Cloudflare Worker's static assets, under _content/<set>/
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 5; spec tests/cloudflare-content-assets.test.ts).
 *
 * The files are written before `next build` by `npm run notes:content-files` (generated/
 * notes-content and generated/gallery-content, each with a _manifest.json). On Vercel they ship
 * inside each function (next.config.mjs outputFileTracingIncludes); a Worker has no disk, so on
 * Cloudflare they ship as static assets and src/lib/notes/contentRead.ts reads them through the
 * ASSETS binding. Static assets belong to the same deploy version as the code, so the two always
 * match.
 *
 * Every file is checked against its manifest entry (size and sha256), and the count against the
 * manifest's count. Any mismatch throws: a Worker missing a chapter would deploy without complaint
 * and fail on that chapter's pages. The manifest itself is not shipped.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export type ContentSource = { set: string; from: string };
export type ContentCopied = { set: string; files: number; bytes: number };

type Manifest = { count: number; files: Record<string, { bytes: number; sha256: string }> };

function readManifest(from: string): Manifest {
  const p = path.join(from, "_manifest.json");
  if (!fs.existsSync(p)) throw new Error(`${from}: no _manifest.json (run \`npm run notes:content-files\` first)`);
  return JSON.parse(fs.readFileSync(p, "utf8")) as Manifest;
}

/** Copies each set into <assetsDir>/_content/<set>/, replacing any earlier copy. Throws on any mismatch, before writing. */
export function copyContentAssets(sources: ContentSource[], assetsDir: string): ContentCopied[] {
  const plans = sources.map(({ set, from }) => {
    const manifest = readManifest(from);
    const names = Object.keys(manifest.files);
    if (names.length === 0) throw new Error(`${set}: the manifest lists no files`);
    if (names.length !== manifest.count) throw new Error(`${set}: the manifest's count is ${manifest.count} but it lists ${names.length} files`);
    const problems: string[] = [];
    let bytes = 0;
    for (const name of names) {
      const file = path.join(from, name);
      if (!fs.existsSync(file)) {
        problems.push(`${name}: missing`);
        continue;
      }
      const buf = fs.readFileSync(file);
      const want = manifest.files[name];
      if (buf.length !== want.bytes || crypto.createHash("sha256").update(buf).digest("hex") !== want.sha256) problems.push(`${name}: does not match the manifest`);
      bytes += buf.length;
    }
    if (problems.length) throw new Error(`${set}: ${problems.length} file(s) wrong: ${problems.slice(0, 10).join("; ")}`);
    return { set, from, names, bytes };
  });

  return plans.map(({ set, from, names, bytes }) => {
    const to = path.join(assetsDir, "_content", set);
    fs.rmSync(to, { recursive: true, force: true });
    for (const name of names) {
      fs.mkdirSync(path.dirname(path.join(to, name)), { recursive: true });
      fs.copyFileSync(path.join(from, name), path.join(to, name));
    }
    return { set, files: names.length, bytes };
  });
}
