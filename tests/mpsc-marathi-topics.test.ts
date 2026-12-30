/**
 * All nine MPSC exams file their Marathi questions under ONE topic list (2026-12-30), so one set of
 * Marathi grammar notes serves them all (src/app/notes/mpsc-marathi). A paper read in later with its
 * own topic names would split the list again and hide its questions from the notes.
 */
import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SCRIPTS = join(process.cwd(), "scripts");
const { topics } = JSON.parse(readFileSync(join(SCRIPTS, "mpsc", "notes", "marathi-topics.json"), "utf8")) as { topics: Record<string, string[]> };
type Item = { n: number; subject: string; chapter: string; subtopic: string };

const papers = ["mpsc", "mpsc-mains"].flatMap((lane) =>
  readdirSync(join(SCRIPTS, lane, "data"))
    .filter((f) => f.endsWith(".merged.json"))
    .map((f) => ({ name: `${lane}/${f}`, path: join(SCRIPTS, lane, "data", f) })),
);

describe("MPSC Marathi topics", () => {
  it("every Marathi question in every MPSC paper uses the shared list", () => {
    let seen = 0;
    const strays: string[] = [];
    for (const p of papers) {
      const doc = JSON.parse(readFileSync(p.path, "utf8"));
      for (const q of (Array.isArray(doc) ? doc : doc.questions) as Item[]) {
        if (q.subject !== "Marathi") continue;
        seen++;
        if (!topics[q.chapter]?.includes(q.subtopic)) strays.push(`${p.name} Q${q.n}: ${q.chapter} > ${q.subtopic}`);
      }
    }
    expect(seen).toBeGreaterThan(2000);
    expect(strays).toEqual([]);
  });
});
