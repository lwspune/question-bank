/** School computers that make lesson videos (0410): the pure parts. */
import { describe, expect, it } from "vitest";
import { hashSecret, isHash, newSecret, pairNumber, pcNames } from "@/lib/videoComputers/pair";
import { qrMatrix } from "@/lib/videoComputers/qr";
import { starterFile } from "@/lib/videoComputers/starter";
import { averageMinutes, type Computer, computerStatus } from "@/lib/videoComputers/status";

describe("pairing codes", () => {
  it("makes a new secret each time, and the same hash and number for one secret", async () => {
    const a = newSecret();
    expect(a).not.toBe(newSecret());
    expect(isHash(a)).toBe(true);
    const h = await hashSecret(a);
    expect(isHash(h)).toBe(true);
    expect(h).toBe(await hashSecret(a));
    expect(h).not.toContain(a);
    expect(pairNumber(h)).toBe(pairNumber(h));
    expect(pairNumber(h)).toBeGreaterThanOrEqual(10);
    expect(pairNumber(h)).toBeLessThanOrEqual(99);
  });
  it("matches Node's own SHA-256", async () => {
    const { createHash } = await import("node:crypto");
    expect(await hashSecret("abc")).toBe(createHash("sha256").update("abc").digest("base64url"));
  });
  it("names the next computers after the ones there are", () => {
    expect(pcNames([], 2)).toEqual(["PC 01", "PC 02"]);
    expect(pcNames(["PC 01", "Lab door", "pc 3"], 3)).toEqual(["PC 02", "PC 04", "PC 05"]);
  });
});

describe("qrMatrix", () => {
  it("draws the three corners and the timing line of a version 5 code", () => {
    const m = qrMatrix("https://www.pyqvault.com/video-generation/add?c=" + "x".repeat(43));
    expect(m.length).toBe(37);
    expect(m.every((r) => r.length === 37)).toBe(true);
    for (const [r, c] of [[0, 0], [0, 30], [30, 0]]) {
      const corner = m.slice(r, r + 7).map((row) => row.slice(c, c + 7).map((x) => (x ? "#" : ".")).join(""));
      expect(corner).toEqual(["#######", "#.....#", "#.###.#", "#.###.#", "#.###.#", "#.....#", "#######"]);
    }
    expect(m[6].slice(8, 29).map(Number)).toEqual(Array.from({ length: 21 }, (_, i) => 1 - (i % 2)));
  });
  it("is the code a real decoder read back (61 of 61 on 2027-01-02; the corners alone do not prove it)", async () => {
    const { createHash } = await import("node:crypto");
    const drawn = qrMatrix("https://www.pyqvault.com/video-generation/add?c=" + "x".repeat(43)).map((r) => r.map(Number).join("")).join("\n");
    expect(createHash("sha256").update(drawn).digest("hex")).toBe("a7834569d3868a18f25923e403296d36a0bd08d26f2bfc3a3b5c100a1fa349f5");
  });
  it("refuses a text that does not fit", () => {
    expect(() => qrMatrix("x".repeat(107))).toThrow();
    expect(qrMatrix("x".repeat(106)).length).toBe(37);
  });
});

describe("starterFile", () => {
  const key = "k".repeat(43);
  it("carries the address and the key, in Windows line endings", () => {
    const f = starterFile("https://www.pyqvault.com", key);
    expect(f).toContain("https://www.pyqvault.com");
    expect(f).toContain(key);
    expect(f.split("\n").slice(0, -1).every((l) => l.endsWith("\r"))).toBe(true);
  });
  it("runs Windows' own programs and its own by full path: Git's tar cannot open a zip, and some computers ignore the current folder", () => {
    const f = starterFile("https://www.pyqvault.com", key);
    expect(f.match(/^\s*(curl|tar|node|run)\b.*$/gm)).toBeNull();
    expect(f).toContain('"%WIN%\\tar.exe"');
    expect(f).toContain('"%DIR%\\node.exe"');
  });
  it("refuses anything that could add a command to the file", () => {
    expect(() => starterFile("https://x.com & del *", key)).toThrow();
    expect(() => starterFile("https://www.pyqvault.com", "a&b")).toThrow();
  });
});

describe("computerStatus", () => {
  const now = Date.parse("2027-01-02T10:00:00Z");
  const ago = (min: number) => new Date(now - min * 60_000).toISOString();
  const base: Computer = {
    id: "1", name: "PC 01", joined: true, started: true, linkUntil: null, paused: false, off: false, seenAt: ago(1), specs: null,
    made: 0, makingSeconds: 0, problem: null, problemAt: null, lesson: null,
  };
  const lesson = { title: "Dot product", progress: 40, takenAt: ago(10) };
  it("says what each computer is doing", () => {
    expect(computerStatus({ ...base, lesson }, false, now)).toBe("working");
    expect(computerStatus(base, false, now)).toBe("waiting");
    expect(computerStatus({ ...base, lesson, seenAt: ago(6) }, false, now)).toBe("away");
    expect(computerStatus({ ...base, paused: true, lesson }, false, now)).toBe("paused");
    expect(computerStatus(base, true, now)).toBe("paused");
    expect(computerStatus({ ...base, off: true }, true, now)).toBe("off");
    expect(computerStatus({ ...base, started: false, seenAt: null }, false, now)).toBe("not-started");
    expect(computerStatus({ ...base, joined: false, started: false, seenAt: null, linkUntil: new Date(now + 1000).toISOString() }, false, now)).toBe("link");
    expect(computerStatus({ ...base, joined: false, started: false, seenAt: null, linkUntil: ago(1) }, false, now)).toBe("link-old");
  });
  it("averages only when there is something to average", () => {
    expect(averageMinutes(base)).toBeNull();
    expect(averageMinutes({ ...base, made: 2, makingSeconds: 3600 })).toBe(30);
  });
});
