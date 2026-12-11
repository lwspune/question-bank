/**
 * Every server action on the superadmin data-partners page checks for a
 * superadmin before it does anything (Phase 5). A server action is a public
 * POST endpoint whatever page renders it, and these write with the
 * service-role client, so a missing check would hand any signed-in visitor
 * the partners' logins and keys. Read from the source: the page is
 * auth-gated, so no headless render reaches it.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const FILE = join(process.cwd(), "src/app/superadmin/data-partners/actions.ts");

function exportedBodies(src: string): { name: string; body: string }[] {
  const out: { name: string; body: string }[] = [];
  const re = /export\s+async\s+function\s+(\w+)\s*\(/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    // The body opens at the first "{" that ends a line: each action's
    // signature, return type included, sits on one line.
    const open = src.indexOf("{\n", m.index);
    out.push({ name: m[1], body: src.slice(open, open + 200) });
  }
  return out;
}

describe("data-partners server actions", () => {
  // A Windows checkout (core.autocrlf) has CRLF line ends; the checks read lines.
  const src = readFileSync(FILE, "utf8").replace(/\r\n/g, "\n");

  it("is a server-action module", () => {
    expect(src.trimStart().startsWith('"use server"')).toBe(true);
  });

  it("exports nothing but async functions (a server-action file can export only those)", () => {
    const exports = src.match(/^export\s+(?!async function|type )\S+/gm) ?? [];
    expect(exports).toEqual([]);
  });

  it("checks for a superadmin as the first thing every action does", () => {
    const bodies = exportedBodies(src);
    expect(bodies.length).toBeGreaterThanOrEqual(9);
    for (const { name, body } of bodies) {
      const firstStatement = body.slice(1).trim().split("\n")[0];
      expect(firstStatement, name).toMatch(/^const \w+ = await gate\(\);$/);
    }
  });

  it("gates with requireSuperadmin", () => {
    expect(src).toMatch(/async function gate\(\)[\s\S]{0,200}await requireSuperadmin\(\)/);
  });
});
