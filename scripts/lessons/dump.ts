/**
 * The brief a chapter's sessions are written from (CLASS_SLIDES.md): its past
 * question types by how many papers asked them, the notes' methods and traps,
 * and every question. Student errors come from errors.sql.
 * Read-only, PUBLIC rows only (anon key).
 *   npx tsx scripts/lessons/dump.ts <notes route> <chapter folder, or its bank name> [--notes | --questions] [--max=<letters of text>]
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import type { SubtopicNote } from "../../src/app/notes/_types";
import { askedLine } from "../../src/lib/lessons/asked";

const EXAM: Record<string, string> = {
  "afcat-maths": "AFCAT",
  "cds-maths": "CDS",
  "nda-maths": "NDA",
  "mht-cet-maths": "MHT-CET",
  "mht-cet-physics": "MHT-CET",
  "mht-cet-chemistry": "MHT-CET",
};
/** CET Biology has a Biomolecules chapter too. */
const SUBJECTS: Record<string, string[]> = {
  maths: ["Maths", "Mathematics", "Elementary Mathematics", "Numerical Ability"],
  physics: ["Physics"],
  chemistry: ["Chemistry"],
};
const [route, folder, ...flags] = process.argv.slice(2);
if (!EXAM[route] || !folder) throw new Error(`usage: dump.ts <${Object.keys(EXAM).join("|")}> <chapter folder> [--notes|--questions]`);
const max = Number(flags.find((f) => f.startsWith("--max="))?.slice(6) ?? 700);
const plain = (s: string) => s.replace(/\\\(|\\\)/g, "$").replace(/\\d?frac/g, "\\f").replace(/\s*\n\s*/g, " / ");
const data = `src/app/notes/${route}/${folder}/_data`;

type Row = {
  id: string;
  text: string;
  context: string | null;
  solution: string | null;
  difficulty: string;
  question_kind: string;
  pyq_year: number | null;
  image_url: string | null;
  options: { label: string; text: string; is_correct: boolean }[];
  subtopics: { name: string } | null;
  homework_plan_group_questions: { n: number; homework_plan_groups: { n: number; tier: string; label: string; sittings: string[] } }[];
};

(async () => {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  // A chapter with no notes is given by its bank name.
  const noted = existsSync(data);
  const { chapterName, subtopicOrder } = noted
    ? (Object.values(await import(`../../${data}/chapter`))[0] as { chapterName: string; subtopicOrder?: string[] })
    : { chapterName: folder, subtopicOrder: undefined };

  if (noted && !flags.includes("--questions")) {
    const notes: SubtopicNote[] = [];
    for (const f of readdirSync(data).filter((x) => x.endsWith(".ts") && !["chapter.ts", "index.ts"].includes(x))) {
      const note = Object.values(await import(`../../${data}/${f.slice(0, -3)}`))[0] as SubtopicNote;
      if (note?.concepts) notes.push(note);
    }
    const place = (n: SubtopicNote) => (subtopicOrder ?? []).indexOf(n.subtopicName);
    for (const note of notes.sort((a, b) => place(a) - place(b))) {
      console.log(`\n==== ${note.subtopicName}`);
      for (const c of note.concepts) {
        console.log(`\n# ${c.name}\n${plain(c.definition).slice(0, 420)}`);
        if ("formula" in c && c.formula) console.log(`F: ${plain(c.formula.latex)}`);
        for (const t of c.traps ?? []) console.log(`TRAP: ${t.title}: ${plain(t.body).slice(0, 300)}`);
      }
    }
  }
  if (flags.includes("--notes")) return;

  const dir = "src/lib/lessons/sessions";
  const used = readdirSync(dir).map((f) => readFileSync(`${dir}/${f}`, "utf8")).join();
  const { data: exam } = await db.from("exams").select("id").eq("name", EXAM[route]).single();
  const rows: Row[] = [];
  for (let from = 0; ; from += 500) {
    const page = await db
      .from("questions")
      .select("*, options(label,text,is_correct), chapters!inner(name, subjects!inner(name)), subtopics(name), homework_plan_group_questions(n, homework_plan_groups(n,tier,label,sittings))")
      .eq("exam_id", exam!.id)
      .eq("visibility", "PUBLIC")
      .eq("chapters.name", chapterName)
      .in("chapters.subjects.name", SUBJECTS[route.split("-").pop()!])
      .order("id")
      .range(from, from + 499);
    if (page.error) throw page.error;
    rows.push(...(page.data as unknown as Row[]));
    if (page.data.length < 500) break;
  }
  const show = (r: Row) => {
    const flagsOf = [r.context && "SET", r.image_url && "FIG", /notice:/i.test(r.solution ?? "") && "NOTICE", used.includes(r.id) && "USED"].filter(Boolean).join(" ");
    const options = [...r.options].sort((a, b) => (a.label < b.label ? -1 : 1)).map((o) => `${o.is_correct ? "*" : ""}${plain(o.text)}`).join(" | ");
    return `[${r.id.slice(0, 8)}] ${r.pyq_year ?? "practice"} ${r.difficulty[0]} ${flagsOf ? `${flagsOf} ` : ""}${plain(r.text).slice(0, max)} => ${options}`;
  };
  // Each question once: under the group its slide will name.
  const groups = new Map<number, { tier: string; label: string; sittings: string[]; rows: Row[] }>();
  const alone = new Map<string, Row[]>();
  for (const r of rows) {
    const mine = r.homework_plan_group_questions.map((g) => g.homework_plan_groups).sort((a, b) => b.sittings.length - a.sittings.length)[0];
    if (!mine) alone.set(r.subtopics?.name ?? "none", [...(alone.get(r.subtopics?.name ?? "none") ?? []), r]);
    else groups.set(mine.n, { ...mine, rows: [...(groups.get(mine.n)?.rows ?? []), r] });
  }
  console.log(`\n######## ${chapterName}: ${rows.length} questions, ${groups.size} groups`);
  for (const g of [...groups.values()].sort((a, b) => b.sittings.length - a.sittings.length)) {
    console.log(`\n## ${g.label} (${askedLine([g]) ?? "once"})`);
    for (const r of g.rows) console.log(show(r));
  }
  for (const [name, list] of alone) {
    console.log(`\n## ASKED ONCE: ${name}`);
    for (const r of list) console.log(show(r));
  }
})();
