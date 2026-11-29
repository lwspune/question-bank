import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";

// Every static opengraph-image is PRERENDERED at build time (they lost
// `runtime = "edge"` for the Cloudflare move), and the build stops at the
// first one the image renderer rejects. The gate never builds, so this
// test renders each one the same way: on 2026-11-29 the root image's
// headline div (text + <br/> + text, no display:flex) failed the deploy.

const APP = join(process.cwd(), "src", "app");

function findOgImages(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    // A [slug] route's image reads the database per request and is never
    // prerendered, so only static routes belong here.
    if (statSync(p).isDirectory()) {
      if (!name.includes("[")) out.push(...findOgImages(p));
    }
    else if (/^(opengraph|twitter)-image\.tsx$/.test(name)) out.push(p);
  }
  return out;
}

const files = findOgImages(APP);

describe("opengraph images render", () => {
  it("finds the share images", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files.map((f) => [relative(process.cwd(), f), f]))(
    "%s renders to a PNG",
    async (_label, file) => {
      const mod = await import(pathToFileURL(file).href);
      const res: Response = await mod.default({ params: Promise.resolve({}) });
      const buf = await res.arrayBuffer();
      expect(buf.byteLength).toBeGreaterThan(1000);
    },
    30_000,
  );
});
