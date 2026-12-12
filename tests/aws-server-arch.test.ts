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

  it("runs a container image on ARM too: the deploy builds the image for the chip it picks (Part 3, 2026-12-12)", () => {
    expect(pickServerArch({ codeMode: "image", nativeFiles: [] })).toEqual({ arch: "arm64", reason: "" });
  });

  it("keeps an image with a compiled add-on on x86 as well", () => {
    expect(pickServerArch({ codeMode: "image", nativeFiles: ["node_modules/foo/foo.node"] }).arch).toBe("x86_64");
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

describe.each([
  ["scripts/aws/prod-deploy.sh", "prod-template.mjs", "nodejs:24"],
  ["scripts/aws/lab-deploy.sh", "lab-template.mjs", "nodejs:24"],
])("%s", (file, template, base) => {
  const sh = readFileSync(file, "utf8");
  it("ships the server as a container image always (Part 3: no zip-or-image switch on size)", () => {
    expect(sh).toMatch(/^MODE=image$/m);
    expect(sh).not.toMatch(/^\s*MODE=zip$/m);
    expect(sh).toContain(`public.ecr.aws/lambda/${base}`);
  });

  it("picks the chip from the built bundle BEFORE building the image, and builds the image for it", () => {
    expect(sh).toMatch(/ARCH=\$\(node scripts\/aws\/server-arch\.mjs "\$SERVER" "\$MODE"\)/);
    expect(sh.indexOf("server-arch.mjs")).toBeLessThan(sh.indexOf("docker build"));
    // A FROM + COPY image needs no emulator for another chip. Lambda refuses an image index with a
    // provenance or SBOM entry, so the build must leave both out.
    expect(sh).toMatch(/docker build[^\n]*--platform "linux\/\$PLATFORM"/);
    expect(sh).toMatch(/docker build[^\n]*--provenance=false/);
    expect(sh).toMatch(/docker build[^\n]*--sbom=false/);
  });

  // Lab run 48926399218 (2026-12-12): "Replacement type updates not supported on stack with
  // disable-rollback". The zip-to-image move replaces the function, so rollback must stay on.
  it("lets CloudFormation roll back, so the server function can be replaced", () => {
    expect(sh).not.toContain("--disable-rollback");
  });

  it("refuses to push an image built for the wrong chip", () => {
    expect(sh).toMatch(/docker image inspect[^\n]*Architecture/);
  });

  it(`hands the chip to ${template}`, () => {
    expect(sh).toMatch(new RegExp(`node scripts/aws/${template.replace(".", "\\.")} [^\\n]*"\\$ARCH"`));
  });
});
