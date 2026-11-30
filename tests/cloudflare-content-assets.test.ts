/**
 * copyContentAssets: puts the content files (generated/notes-content, generated/gallery-content,
 * written by `npm run notes:content-files` before `next build`) into the Worker's static assets
 * under _content/<set>/, where src/lib/notes/contentRead.ts reads them on Cloudflare.
 *
 * WHY it checks every file against the manifest: a Worker missing one chapter would deploy fine
 * and fail on that chapter's pages. The copy is refused, not trimmed, on any mismatch.
 */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { copyContentAssets } from "../scripts/lib/cloudflareContentAssets";

let root: string;
const sha = (s: string) => crypto.createHash("sha256").update(s).digest("hex");

function writeSet(folder: string, files: Record<string, string>, manifestOverride?: object) {
  const dir = path.join(root, folder);
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
  const manifest = manifestOverride ?? {
    count: Object.keys(files).length,
    files: Object.fromEntries(Object.entries(files).map(([n, t]) => [n, { bytes: Buffer.byteLength(t), sha256: sha(t) }])),
  };
  fs.writeFileSync(path.join(dir, "_manifest.json"), JSON.stringify(manifest));
  return dir;
}

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), "cf-content-"));
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

describe("copyContentAssets", () => {
  it("copies every manifest file into _content/<set>/ and reports the counts", () => {
    const notes = writeSet("notes", { "nda-maths/statistics.json": '{"a":1}', "nda-maths/sets.json": '{"b":2}' });
    const gallery = writeSet("gallery", { "cds-maths.json": '{"c":3}' });
    const assets = path.join(root, "assets");
    const r = copyContentAssets([{ set: "notes", from: notes }, { set: "gallery", from: gallery }], assets);
    expect(r).toEqual([{ set: "notes", files: 2, bytes: 14 }, { set: "gallery", files: 1, bytes: 7 }]);
    expect(fs.readFileSync(path.join(assets, "_content/notes/nda-maths/statistics.json"), "utf8")).toBe('{"a":1}');
    expect(fs.readFileSync(path.join(assets, "_content/gallery/cds-maths.json"), "utf8")).toBe('{"c":3}');
  });

  it("does not ship the manifest itself", () => {
    const notes = writeSet("notes", { "a/b.json": "{}" });
    const assets = path.join(root, "assets");
    copyContentAssets([{ set: "notes", from: notes }], assets);
    expect(fs.existsSync(path.join(assets, "_content/notes/_manifest.json"))).toBe(false);
  });

  it("replaces an earlier copy instead of merging into it", () => {
    const notes = writeSet("notes", { "a/b.json": "{}" });
    const assets = path.join(root, "assets");
    fs.mkdirSync(path.join(assets, "_content/notes/old"), { recursive: true });
    fs.writeFileSync(path.join(assets, "_content/notes/old/gone.json"), "{}");
    copyContentAssets([{ set: "notes", from: notes }], assets);
    expect(fs.existsSync(path.join(assets, "_content/notes/old/gone.json"))).toBe(false);
  });

  it("refuses a file that does not match its manifest entry", () => {
    const notes = writeSet("notes", { "a/b.json": "{}" }, { count: 1, files: { "a/b.json": { bytes: 2, sha256: sha("other") } } });
    expect(() => copyContentAssets([{ set: "notes", from: notes }], path.join(root, "assets"))).toThrow(/a\/b\.json/);
  });

  it("refuses a missing file, a count that disagrees and a missing manifest", () => {
    const missing = writeSet("m", {}, { count: 1, files: { "x.json": { bytes: 2, sha256: sha("{}") } } });
    expect(() => copyContentAssets([{ set: "notes", from: missing }], path.join(root, "a1"))).toThrow(/x\.json/);
    const counted = writeSet("c", { "y.json": "{}" }, { count: 5, files: { "y.json": { bytes: 2, sha256: sha("{}") } } });
    expect(() => copyContentAssets([{ set: "notes", from: counted }], path.join(root, "a2"))).toThrow(/count/);
    const bare = path.join(root, "bare");
    fs.mkdirSync(bare);
    expect(() => copyContentAssets([{ set: "notes", from: bare }], path.join(root, "a3"))).toThrow(/manifest/);
  });

  it("refuses an empty set (a build that skipped notes:content-files)", () => {
    const empty = writeSet("e", {});
    expect(() => copyContentAssets([{ set: "notes", from: empty }], path.join(root, "assets"))).toThrow(/no files/);
  });
});
