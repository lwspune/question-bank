/**
 * What a class session is written from: a notes page in short, and the bank
 * questions that fit a slide. Read-only, PUBLIC rows only (anon key).
 *   npx tsx scripts/lessons/dump.ts <notes chapter folder> <data file[,file]> [--n=26]
 */
import { readFileSync, readdirSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import type { SubtopicNote } from "../../src/app/notes/_types";

const [folder, files, ...rest] = process.argv.slice(2);
const N = Number(rest.find((a) => a.startsWith("--n="))?.slice(4) ?? 22);
const NOTES = "../../src/app/notes/afcat-maths";
const plain = (s: string) => s.replace(/\\\(|\\\)/g, "$").replace(/\\d?frac/g, "\\f").replace(/\s*\n\s*/g, " / ");

type Row = {
  id: string;
  text: string;
  context: string | null;
  solution: string | null;
  difficulty: string;
  question_kind: string;
  pyq_year: number | null;
  image_url?: string | null;
  options: { label: string; text: string; is_correct: boolean }[];
};

(async () => {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const dir = "src/lib/lessons/sessions";
  const used = readdirSync(dir, { recursive: true })
    .filter((f) => String(f).endsWith(".ts"))
    .map((f) => readFileSync(`${dir}/${f}`, "utf8"))
    .join();
  const { chapterName } = Object.values(await import(`${NOTES}/${folder}/_data/chapter`))[0] as { chapterName: string };
  const { data: exam } = await db.from("exams").select("id").eq("name", "AFCAT").single();
  for (const file of files.split(",")) {
    const note = Object.values(await import(`${NOTES}/${folder}/_data/${file}`))[0] as SubtopicNote;
    console.log(`\n==== ${chapterName} > ${note.subtopicName}\n${note.whyItMatters}`);
    for (const c of note.concepts as any[]) {
      console.log(`\n# ${c.name}\n${plain(c.definition)}${c.formula ? `\nF: ${plain(c.formula.latex)}` : ""}`);
      if (c.authoredExample) console.log(`EX: ${plain(c.authoredExample.prompt)} => ${plain(c.authoredExample.steps.join(" | "))} => ${plain(c.authoredExample.answer)}`);
      for (const p of c.practiceSet ?? []) console.log(`P: ${plain(p.prompt)} => ${plain(p.answer)}`);
      for (const t of c.traps ?? []) console.log(`TRAP: ${t.title}: ${plain(t.body)}`);
    }
    const { data, error } = await db
      .from("questions")
      .select("*, options(label,text,is_correct), chapters!inner(name), subtopics!inner(name)")
      .eq("exam_id", exam!.id)
      .eq("visibility", "PUBLIC")
      .eq("chapters.name", chapterName)
      .eq("subtopics.name", note.subtopicName)
      .order("id")
      .limit(1000);
    if (error) throw error;
    const seen = new Set<string>();
    // A question has to fit one slide with its working open, and not repeat another with new numbers.
    const fits = (data as unknown as Row[]).filter((r) => {
      const shape = r.text.replace(/[\d\W]+/g, "").toLowerCase().slice(0, 45);
      const lines = (r.solution ?? "").split("\n").length;
      const ok =
        !used.includes(r.id) && !r.context && !r.image_url && r.solution && !/notice:/i.test(r.solution) && lines <= 7 &&
        r.text.length <= 260 && r.solution.length <= 420 && r.options.length === 4 && !seen.has(shape);
      if (ok) seen.add(shape);
      return ok;
    });
    const pyq = fits.filter((r) => r.question_kind === "pyq");
    const of = (d: string) => fits.filter((r) => r.question_kind !== "pyq" && r.difficulty === d);
    const [e, m, h] = [of("EASY"), of("MODERATE"), of("HARD")];
    const room = Math.max(0, N - pyq.length);
    const hard = h.slice(0, Math.ceil(room * 0.3));
    const easy = e.slice(0, Math.ceil(room * 0.35));
    const pick = [...pyq, ...easy, ...m.slice(0, room - hard.length - easy.length), ...hard];
    console.log(`\nQUESTIONS ${pick.length} of ${fits.length} that fit, ${data!.length} in all`);
    for (const r of pick) {
      const key = r.options.find((o) => o.is_correct)?.text ?? "NO KEY";
      console.log(`[${r.id.slice(0, 8)}] ${r.question_kind === "pyq" ? `PYQ ${r.pyq_year} ` : ""}${r.difficulty[0]} ${plain(r.text)} => ${plain(key)} S: ${plain(r.solution ?? "").slice(0, 130)}`);
    }
  }
})();
