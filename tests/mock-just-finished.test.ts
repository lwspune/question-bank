/**
 * Back from a mock result (2026-12-30): the finished test is taken out of the
 * history, so Back reaches the test's own page, which must then re-read itself
 * instead of showing the copy from before the test ("Resume test").
 */
import { readFileSync } from "fs";
import { describe, expect, it } from "vitest";
import { markJustFinished, takeJustFinished } from "@/lib/mocks/justFinished";

function memoryStorage() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
}

describe("justFinished", () => {
  it("is read once, by that test's page only", () => {
    const s = memoryStorage();
    markJustFinished("nda-2024-maths", s);
    expect(takeJustFinished("cds-2024-maths", s)).toBe(false);
    expect(takeJustFinished("nda-2024-maths", s)).toBe(true);
    expect(takeJustFinished("nda-2024-maths", s)).toBe(false);
  });

  it("never breaks a hand-in when storage is blocked", () => {
    const blocked = {
      getItem: () => { throw new Error("blocked"); },
      setItem: () => { throw new Error("blocked"); },
      removeItem: () => { throw new Error("blocked"); },
    };
    expect(() => markJustFinished("x", blocked)).not.toThrow();
    expect(takeJustFinished("x", blocked)).toBe(false);
  });

  it("the runner replaces itself with the result, never stacks it on top", () => {
    const src = readFileSync("src/app/mock/[slug]/attempt/[attemptId]/MockRunner.tsx", "utf8");
    expect(src).toContain("router.replace(`/mock/attempt/${attempt.id}/result`)");
    expect(src).not.toContain("router.push(`/mock/attempt/");
  });

  it("both pages a test starts from read the note: a mock re-reads itself, homework goes to its list", () => {
    const mock = readFileSync("src/app/mock/[slug]/StartMock.tsx", "utf8");
    expect(mock).toMatch(/if \(takeJustFinished\(slug\)\) router\.refresh\(\)/);
    // The server's count is read on every render: a copy kept in state said "3 of 3 free" after one was used.
    expect(mock).not.toMatch(/useState<MockStartState>\(startState\)/);
    expect(mock).toContain("lockedState ?? startState");
    // A handed-in homework's start page only redirects to the result: refreshing it would bounce again.
    const homework = readFileSync("src/app/me/homework/[slug]/StartHomework.tsx", "utf8");
    expect(homework).toMatch(/if \(takeJustFinished\(slug\)\) router\.replace\("\/me\/homework"\)/);
  });
});
