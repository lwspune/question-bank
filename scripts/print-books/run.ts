/**
 * Print books for any exam (README.md): the question bank (every PUBLIC
 * question, answer key after each chapter) and the notes, as A4 Word files
 * with an index and page numbers, plus a PDF of each. Read-only against the
 * database. Needs pandoc (notes) and Microsoft Word (index, page numbers, PDF).
 *
 *   npm run print:books -- --exam=spi [--only=qbank|notes] [--out=<dir>] [--no-pdf]
 */
import { execFileSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { ABOUT } from "./about";
import { resolveExam, subjectOrderFor } from "./common";
import { orderChapters } from "./lib";
import { buildNotes, loadExamNotes } from "./notes";
import { CHAPTER_ORDER } from "./orders";
import { buildQbank } from "./qbank";

const local = path.join(process.cwd(), ".env.local");
if (fs.existsSync(local)) require("dotenv").config({ path: local, override: true });

function arg(name: string): string | undefined {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit?.slice(name.length + 3);
}

async function main() {
  const slug = arg("exam");
  if (!slug) throw new Error("usage: npm run print:books -- --exam=<slug> [--only=qbank|notes] [--out=<dir>] [--no-pdf]");
  const only = arg("only");
  if (only && only !== "qbank" && only !== "notes") throw new Error(`--only must be qbank or notes, not "${only}"`);
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set (run from the main checkout)");
  const client = createClient(url, key, { auth: { persistSession: false } });

  const exam = await resolveExam(client, slug);
  const outDir = path.resolve(arg("out") ?? path.join("generated-papers", "print-books", slug));
  fs.mkdirSync(outDir, { recursive: true });
  const base = exam.displayName.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "");
  const notes = await loadExamNotes(client, exam);
  const about = ABOUT[slug];
  if (!about) console.log(`no about page for ${slug} in scripts/print-books/about.ts: the books start at the index`);
  const written: string[] = [];

  if (only !== "notes") {
    const { docx, summary } = await buildQbank(client, exam, notes, about);
    const file = path.join(outDir, `${base}_Question_Bank.docx`);
    fs.writeFileSync(file, docx);
    written.push(file);
    console.log(`question bank: ${summary}`);
  }
  if (only !== "qbank") {
    if (!notes.length) {
      console.log(`notes: ${exam.displayName} has no /notes chapters, skipped`);
    } else {
      const bySize = new Map<string, number>();
      for (const n of notes) bySize.set(n.subject, (bySize.get(n.subject) ?? 0) + 1);
      const subjects = subjectOrderFor(slug, [...bySize].sort((a, b) => b[1] - a[1]).map(([s]) => s));
      const ordered = orderChapters(
        notes.map((n) => ({ ...n, name: n.chapter.chapterName, orderIndex: 0, notesPos: n.pos })),
        subjects,
        CHAPTER_ORDER[slug]
      );
      const { docx, summary } = await buildNotes(exam, ordered, subjects, about);
      const file = path.join(outDir, `${base}_Notes.docx`);
      fs.writeFileSync(file, docx);
      written.push(file);
      console.log(`notes: ${summary}`);
    }
  }

  if (written.length && !process.argv.includes("--no-pdf")) {
    const ps1 = path.join(__dirname, "finish.ps1");
    for (const file of written) {
      const out = execFileSync("powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", ps1, "-Docx", file], {
        encoding: "utf8",
        timeout: 20 * 60 * 1000,
      });
      process.stdout.write(out);
    }
  } else {
    for (const f of written) console.log(f);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
