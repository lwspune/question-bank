import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pickServerArch, findNativeFiles } from "../scripts/aws/server-arch.mjs";

/**
 * Cost (owner 2026-12-11): the server function runs on ARM (20% cheaper per second than x86) once
 * headless Chrome left it for the PDF function. The bundle is built on GitHub's x86 machine, so a
 * compiled add-on in it would be x86-only and break on ARM: then the server stays on x86 and the
 * deploy says so, instead of taking the site down.
 */
describe("pickServerArch", () => {
  it("runs a plain JavaScript zip on ARM", () => {
    expect(pickServerArch({ codeMode: "zip", nativeFiles: [] })).toEqual({ arch: "arm64", reason: "" });
  });

  it("stays on x86 when the bundle carries a compiled add-on, and names it", () => {
    const r = pickServerArch({ codeMode: "zip", nativeFiles: ["node_modules/foo/build/foo.node"] });
    expect(r.arch).toBe("x86_64");
    expect(r.reason).toMatch(/foo\.node/);
  });

  it("stays on x86 as a container image (the image is built for x86)", () => {
    expect(pickServerArch({ codeMode: "image", nativeFiles: [] }).arch).toBe("x86_64");
  });
});

describe("findNativeFiles", () => {
  let dir: string;
  beforeAll(() => {
    dir = mkdtempSync(join(tmpdir(), "server-arch-"));
    mkdirSync(join(dir, "node_modules", "a", "build"), { recursive: true });
    mkdirSync(join(dir, ".next", "server"), { recursive: true });
    writeFileSync(join(dir, "index.mjs"), "export const handler = 1;");
    writeFileSync(join(dir, ".next", "server", "page.js"), "module.exports = {};");
    writeFileSync(join(dir, "node_modules", "a", "build", "a.node"), "not really elf");
    writeFileSync(join(dir, "node_modules", "a", "bin"), Buffer.from([0x7f, 0x45, 0x4c, 0x46, 2, 1, 1, 0]));
    writeFileSync(join(dir, "empty"), "");
  });
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it("finds .node files and Linux binaries anywhere in the bundle, and nothing else", () => {
    expect(findNativeFiles(dir).sort()).toEqual(["node_modules/a/bin", "node_modules/a/build/a.node"]);
  });
});

describe("prod-deploy.sh", () => {
  const sh = readFileSync("scripts/aws/prod-deploy.sh", "utf8");
  it("picks the server's chip from the built bundle and hands it to the template", () => {
    expect(sh).toMatch(/ARCH=\$\(node scripts\/aws\/server-arch\.mjs "\$SERVER" "\$MODE"\)/);
    expect(sh).toMatch(/node scripts\/aws\/prod-template\.mjs [^\n]*"\$ARCH"/);
    expect(sh.indexOf("server-arch.mjs")).toBeGreaterThan(sh.indexOf("MODE=zip"));
  });
});
