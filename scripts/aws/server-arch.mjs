// AWS PRODUCTION: which chip the server function runs on (cost, owner 2026-12-11).
//
//   node scripts/aws/server-arch.mjs <server bundle dir> <zip|image>
//
// Prints `arm64` or `x86_64` on stdout (and the reason for x86 on stderr). ARM is 20% cheaper per
// second, and since headless Chrome moved to the PDF function (2026-12-11) the server is plain
// JavaScript. But the bundle is built on GitHub's x86 machine, so a compiled add-on in it (a `.node`
// file or any Linux binary) would be x86-only and break on ARM: then the server stays on x86 and the
// deploy warns, instead of taking the site down. The rule is the same for a container image (bundle
// plan Part 3, 2026-12-12): the deploy builds the image for the chip picked here, so only a compiled
// add-on keeps it on x86.
import { readdirSync, openSync, readSync, closeSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

/**
 * @param {{ codeMode: "zip" | "image", nativeFiles: string[] }} input
 * @returns {{ arch: "arm64" | "x86_64", reason: string }}
 */
export function pickServerArch({ codeMode, nativeFiles }) {
  if (!["zip", "image"].includes(codeMode)) throw new Error(`code type not allowed: ${codeMode}`);
  if (nativeFiles.length) {
    const shown = nativeFiles.slice(0, 10).join(", ");
    return { arch: "x86_64", reason: `${nativeFiles.length} compiled file(s) in the bundle: ${shown}${nativeFiles.length > 10 ? ", ..." : ""}` };
  }
  return { arch: "arm64", reason: "" };
}

const ELF = Buffer.from([0x7f, 0x45, 0x4c, 0x46]);

function isElf(file) {
  const fd = openSync(file, "r");
  try {
    const b = Buffer.alloc(4);
    return readSync(fd, b, 0, 4, 0) === 4 && b.equals(ELF);
  } finally {
    closeSync(fd);
  }
}

/** Every `.node` file and every Linux binary under `dir`, as paths relative to it (forward slashes). */
export function findNativeFiles(dir) {
  const found = [];
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile() && (e.name.endsWith(".node") || isElf(p))) found.push(relative(dir, p).split("\\").join("/"));
    }
  };
  walk(dir);
  return found;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [dir, codeMode] = process.argv.slice(2);
  if (!dir || !["zip", "image"].includes(codeMode)) {
    console.error("usage: server-arch.mjs <server bundle dir> <zip|image>");
    process.exit(2);
  }
  const { arch, reason } = pickServerArch({ codeMode, nativeFiles: findNativeFiles(dir) });
  if (reason) console.error(`server stays on x86: ${reason}`);
  console.log(arch);
}
