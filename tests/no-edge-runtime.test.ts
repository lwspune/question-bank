/**
 * No route may use `export const runtime = "edge"` (CLOUDFLARE_MOVE_SPEC.md Phase 3).
 *
 * WHY: the site is moving to Cloudflare Workers through the OpenNext adapter, which runs every
 * route on its Node runtime and does not support Next's edge runtime. The 14 OG image routes
 * were the only users; on Node they work on both hosts and are built once at build time.
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

function routeFiles(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) routeFiles(p, out);
    else if (/\.(ts|tsx)$/.test(e.name)) out.push(p);
  }
  return out;
}

describe("edge runtime", () => {
  it("is used by no file under src/app", () => {
    const edge = routeFiles(path.join(process.cwd(), "src", "app")).filter((f) =>
      /export\s+const\s+runtime\s*=\s*["']edge["']/.test(fs.readFileSync(f, "utf8"))
    );
    expect(edge.map((f) => path.relative(process.cwd(), f))).toEqual([]);
  });
});
