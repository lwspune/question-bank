import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import config from "../open-next.aws.prod.config";

/**
 * The production build splits the PDF routes into their own function (owner 2026-12-10, bundle
 * plan Part 2), so headless Chrome leaves the main server's 250 MB zip. Two ways that goes wrong,
 * both silent until a student taps Download:
 *  - a route that prints a PDF is left out, so Chrome is packed back into the main function;
 *  - a CloudFront pattern catches a route the PDF function does not carry, which then 404s there
 *    (`/api/export/access` sits under the same path and does not print).
 */
const APP = join(process.cwd(), "src", "app");

function routeFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return routeFiles(p);
    return /^(route|page)\.tsx?$/.test(n) ? [p] : [];
  });
}
/** src/app/api/export/route.ts -> app/api/export/route (OpenNext's route name). */
const routeName = (file: string) => "app/" + relative(APP, file).split(sep).join("/").replace(/\.tsx?$/, "");
/** The URL a route answers, with a sample value in each dynamic segment. */
const urlOf = (file: string) =>
  "/" +
  relative(APP, file)
    .split(sep)
    .slice(0, -1)
    .filter((s) => !/^\(.*\)$/.test(s) && !s.startsWith("@"))
    .map((s) => (s.startsWith("[") ? "x" : s))
    .join("/");
/** CloudFront path pattern: `*` any characters, `?` one; a missing leading `/` is added. */
const matches = (pattern: string, path: string) => {
  const p = pattern.startsWith("/") ? pattern : "/" + pattern;
  const re = new RegExp("^" + p.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$");
  return re.test(path);
};

const pdf = (config as any).functions?.pdf;
const files = routeFiles(APP);
const printers = files.filter((f) => /lib\/export\/pdf\/printPdf/.test(readFileSync(f, "utf8")));

describe("the PDF function (open-next.aws.prod.config.ts)", () => {
  it("carries exactly the routes that print with Chrome", () => {
    expect(printers.length).toBeGreaterThanOrEqual(4);
    expect([...pdf.routes].sort()).toEqual(printers.map(routeName).sort());
  });

  it("CloudFront sends each of its routes to it, and no other route", () => {
    const own = new Set(pdf.routes);
    for (const f of files) {
      const hit = pdf.patterns.some((p: string) => matches(p, urlOf(f)));
      expect(hit, `${urlOf(f)} (${routeName(f)})`).toBe(own.has(routeName(f)));
    }
    expect(files.some((f) => urlOf(f) === "/api/export/access")).toBe(true);
  });

  it("runs behind the same origin guard and caches as the main server", () => {
    expect(pdf.override).toEqual((config as any).default.override);
  });
});
