/**
 * Checks one chapter's session file without the registry, so many can be
 * written at once (CLASS_SLIDES.md section 7): fills in short question ids,
 * then the rule book, the live bank and the labels. Writes every slide as text
 * with the bank's working, and a sheet of each session's pictures.
 * Read-only on the bank, PUBLIC rows only (anon key). The tests stay the gate.
 *   npx tsx scripts/lessons/check.ts <session file> <out folder>
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { askedLine } from "../../src/lib/lessons/asked";
import { labelsThatDoNotFit, pictureAlt } from "../../src/lib/lessons/pictures";
import { bankQuestionIds, flattenSession, sessionMinutes } from "../../src/lib/lessons/session";
import type { LessonSession } from "../../src/lib/lessons/types";
import { queryQuestionsByIds } from "../../src/lib/questions/query";
import { sheet } from "./sheet";

const [file, out] = process.argv.slice(2);
if (!file || !out) throw new Error("usage: check.ts <session file> <out folder>");
const faults: string[] = [];
const NOTE = /^\s*\*\*Note:?\*\*/;
type Group = { label: string; tier: string; sittings: string[]; homework_plan_group_questions: { question_id: string; questions?: { solution: string | null } }[] };

(async () => {
  mkdirSync(out, { recursive: true });
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const text = readFileSync(file, "utf8");
  const of = (k: string) => new RegExp(`\\b${k}: "([^"]+)"`).exec(text)?.[1] ?? "";
  const [exam, subject, chapter] = [of("exam"), of("subject"), of("chapter")];
  const { data: bank, error } = await db
    .from("questions")
    .select("id, chapters!inner(name, subjects!inner(name, exams!inner(name)))")
    .eq("visibility", "PUBLIC")
    .eq("chapters.name", chapter)
    .eq("chapters.subjects.name", subject)
    .eq("chapters.subjects.exams.name", exam)
    .range(0, 999);
  if (error) throw error;
  if (!bank.length) throw new Error(`no questions for ${exam} / ${subject} / ${chapter}`);
  const filled = text.replace(/"([0-9a-f]{8})"/g, (whole, short: string) => {
    const ids = bank.filter((r) => r.id.startsWith(short));
    if (ids.length === 1) return `"${ids[0].id}"`;
    faults.push(`${short} names ${ids.length} public questions of this chapter`);
    return whole;
  });
  if (filled !== text) writeFileSync(file, filled);

  const mod = (await import(pathToFileURL(resolve(file)).href)) as Record<string, unknown>;
  const sessions = [mod, mod.default as Record<string, unknown> | undefined]
    .flatMap((m) => Object.values(m ?? {}))
    .flatMap((v) => (Array.isArray(v) ? v : []))
    .filter((v, i, list): v is LessonSession => !!v?.stages && list.indexOf(v) === i);
  if (!sessions.length) throw new Error("the file exports no sessions");
  const all = sessions.flatMap((s) => flattenSession(s)).flatMap(({ slide }) => (slide.kind === "question" ? [slide.questionId] : slide.kind === "homework" ? slide.questionIds : []));
  const whole = [...new Set(all)].filter((id) => id.length > 8);
  const rows = new Map((await queryQuestionsByIds(db, whole)).map((r) => [r.id, r]));
  for (const id of new Set(all.filter((x, i) => all.indexOf(x) !== i))) faults.push(`${id.slice(0, 8)} is used twice in the chapter`);

  // What the papers keep asking, by the daily homework plan.
  const { data: groups, error: bad } = await db
    .from("homework_plan_groups")
    .select("label, tier, sittings, homework_plans!inner(exams!inner(name)), homework_plan_group_questions!inner(question_id, questions!inner(solution, chapters!inner(name, subjects!inner(name))))")
    .eq("homework_plans.exams.name", exam)
    .eq("homework_plan_group_questions.questions.chapters.name", chapter)
    .eq("homework_plan_group_questions.questions.chapters.subjects.name", subject);
  if (bad) throw bad;
  const asked = groups as unknown as Group[];
  const has = (g: Group, id: string) => g.homework_plan_group_questions.some((x) => x.question_id === id);
  for (const g of asked.filter((x) => x.sittings.length >= 3 && !all.some((id) => has(x, id)))) {
    // Every question of it is misprinted: our own question teaches the type instead.
    if (g.homework_plan_group_questions.every((x) => NOTE.test(x.questions?.solution ?? ""))) continue;
    faults.push(`TYPE LEFT OUT, ${g.sittings.length} papers: ${g.label} [${g.homework_plan_group_questions.slice(0, 4).map((x) => x.question_id.slice(0, 8)).join(" ")}]`);
  }

  const lines: string[] = [];
  const say = (id: string) => {
    const r = rows.get(id);
    if (!r) return `${id.slice(0, 8)}: NOT PUBLIC`;
    const when = askedLine(asked.filter((g) => has(g, id)));
    const options = r.options.map((o) => `${o.isCorrect ? "*" : ""}${o.label}) ${o.text}`).join(" | ");
    return `${id.slice(0, 8)} (${r.pyqYear ?? "practice"}${when ? `, ${when}` : ""}): ${r.context ? `[passage] ${r.context}\n` : ""}${r.text}${r.imageUrl ? " [FIGURE]" : ""}\n   ${options}\n   WORKING: ${(r.solution ?? "NONE").slice(0, 1500)}`;
  };
  for (const s of sessions) {
    const at = (m: string) => faults.push(`${s.slug}: ${m}`);
    const flat = flattenSession(s);
    const slides = flat.map((x) => x.slide);
    const qs = slides.flatMap((x) => (x.kind === "question" ? [x] : []));
    const teaching = slides.filter((x) => x.kind !== "homework");
    const canCarry = teaching.filter((x) => x.kind !== "recap");
    const pictures = slides.flatMap((x, i) => ("picture" in x && x.picture ? [{ n: i + 1, picture: x.picture }] : []));
    if (sessionMinutes(s) !== 60) at("not 60 minutes");
    if (teaching.length < 14 || teaching.length > 20) at(`${teaching.length} slides before homework; 15 to 18 is right, 20 at most`);
    if (!["try", "question"].includes(s.stages[1].slides[0]?.kind)) at("basic must start with a question to the class");
    for (const stage of s.stages) if (!stage.slides.length) at(`${stage.id} is empty`);
    if (slides[slides.length - 1].kind !== "homework") at("homework must be last");
    if (s.stages[4].slides.slice(0, 2).map((x) => x.kind).join() !== "mistake,recap") at("close must be mistake, recap, homework");
    if (qs.filter((x) => x.trap).length < 2) at("fewer than 2 traps");
    if (qs.filter((x) => x.faster).length < 2) at("fewer than 2 faster ways");
    for (const x of qs) for (const l of [x.trap, x.faster]) if (l && l.length > 150) at(`over 150 letters: ${l}`);
    if (pictures.length < canCarry.length / 2) at(`${pictures.length} pictures on ${canCarry.length} slides; half is the least`);
    for (const { n, picture } of pictures) for (const l of labelsThatDoNotFit(picture)) at(`slide ${n}: label does not fit or sits on another: ${l}`);
    for (const x of slides) {
      if (x.kind === "idea" || x.kind === "recap") {
        if (x.points.length > 4) at(`over 4 points: ${x.points[0]}`);
        for (const p of x.points) if (p.length > 130) at(`over 130 letters: ${p}`);
      }
      if (x.kind === "worked" && x.steps.length > 4) at(`over 4 steps: ${x.title}`);
    }
    const json = JSON.stringify(slides);
    if (/[\u2014\u2013]| -- /.test(json)) at("a long dash");
    if (json.split("\\\\(").length !== json.split("\\\\)").length) at("maths not balanced");
    for (const id of bankQuestionIds(s)) {
      const r = rows.get(id);
      const short = id.slice(0, 8);
      if (!r) {
        at(`${short} is not public`);
        continue;
      }
      if (r.chapter.name !== chapter) at(`${short} is from ${r.chapter.name}`);
      if (r.options.filter((o) => o.isCorrect).length !== 1) at(`${short} has no single right option`);
      if (!r.solution) at(`${short} has no solution`);
      if (NOTE.test(r.solution ?? "")) at(`${short} carries a Note: leave it out`);
    }
    lines.push(`\n##### ${s.slug}: ${s.title}\n${s.goal}`);
    flat.forEach(({ slide, stage }, i) => {
      lines.push(`\n[${i + 1} ${stage.id}] ${slide.kind.toUpperCase()}`);
      if (slide.kind === "question") {
        lines.push(say(slide.questionId));
        if (slide.trap) lines.push(`   TRAP: ${slide.trap}`);
        if (slide.faster) lines.push(`   FASTER: ${slide.faster}`);
      } else if (slide.kind === "homework") lines.push(...slide.questionIds.map(say));
      else lines.push(JSON.stringify({ ...slide, picture: undefined, kind: undefined }).replaceAll("\\\\", "\\"));
      if ("picture" in slide && slide.picture) lines.push(`   PICTURE${slide.picture.withAnswer ? " (with the answer)" : ""}: ${pictureAlt(slide.picture)}`);
    });
    await sheet(out, s.slug, pictures);
  }
  const name = basename(file, ".ts");
  writeFileSync(`${out}/${name}.txt`, lines.join("\n"));
  console.log(faults.length ? faults.join("\n") : "no faults");
  console.log(`${sessions.length} sessions, ${all.length} questions, ${faults.length} faults. Slides as text: ${out}/${name}.txt; pictures: ${out}/<slug>.jpg`);
  process.exit(faults.length ? 1 : 0);
})();
