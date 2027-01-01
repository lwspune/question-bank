/**
 * Checks a file of chapter openers without the registry: the rules of
 * tests/lesson-openers.test.ts and the live counts of ASKED. Writes the slides as
 * text and a sheet of pictures per opener. Read-only, anon key.
 *   npx tsx scripts/lessons/checkOpeners.ts <openers file> <out folder>
 * The file exports OPENERS: LessonSession[] and ASKED: Record<chapter, Asked[]>.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { labelsThatDoNotFit, pictureAlt } from "../../src/lib/lessons/pictures";
import { bankQuestionIds, flattenSession, sessionMinutes } from "../../src/lib/lessons/session";
import type { LessonSession } from "../../src/lib/lessons/types";
import type { Asked } from "../../src/lib/lessons/write";
import { sheet } from "./sheet";

const [file, out] = process.argv.slice(2);
if (!file || !out) throw new Error("usage: checkOpeners.ts <openers file> <out folder>");
const faults: string[] = [];
type Mod = Record<string, unknown>;
const load = async (f: string) => {
  const m = (await import(pathToFileURL(resolve(f)).href)) as Mod;
  return { ...((m.default as Mod | undefined) ?? {}), ...m };
};
/** The chapter's own sessions, and the chapters taught before it, from the exam's list file (cet.ts). */
const LIST = readFileSync(`${dirname(file)}/cet.ts`, "utf8");

(async () => {
  mkdirSync(out, { recursive: true });
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const mod = await load(file);
  const openers = mod.OPENERS as LessonSession[];
  const asked = mod.ASKED as Record<string, Asked[]>;
  if (!Array.isArray(openers) || !asked) throw new Error("the file must export OPENERS and ASKED");
  const order = [...LIST.matchAll(/^ {2}\.\.\.(CET_[A-Z0-9_]+),/gm)].map((m) => m[1]);
  const files = readdirSync(dirname(file)).filter((f) => /^cet-(maths|physics|chemistry)-/.test(f));
  const constOf = new Map(files.map((f) => [/export const (CET_\w+)/.exec(readFileSync(`${dirname(file)}/${f}`, "utf8"))?.[1], f]));
  const taught: { subject: string; chapter: string; file: string }[] = order.flatMap((c) => {
    const f = constOf.get(c);
    if (!f) return [];
    const text = readFileSync(`${dirname(file)}/${f}`, "utf8");
    const of = (k: string) => new RegExp(`\\b${k}: "([^"]+)"`).exec(text)?.[1] ?? "";
    return [{ subject: of("subject"), chapter: of("chapter"), file: f }];
  });
  const lines: string[] = [];
  for (const o of openers) {
    const at = (m: string) => faults.push(`${o.slug}: ${m}`);
    const slides = flattenSession(o).map((x) => x.slide);
    const checks = slides.flatMap((x) => (x.kind === "check" ? [x] : []));
    const here = taught.findIndex((c) => c.subject === o.subject && c.chapter === o.chapter);
    if (here < 0) at("no such chapter in cet.ts");
    const own = Object.values(await load(`${dirname(file)}/${taught[here]?.file}`)).flatMap((v) => (Array.isArray(v) ? v : [])).filter((v): v is LessonSession => !!v?.stages);
    if (sessionMinutes(o) !== 10 || o.stages.map((s) => s.id).join() !== "why,ready") at("must be why, then ready, 10 minutes");
    if (!/\b50\b/.test(JSON.stringify(slides[0]))) at("the first slide does not name the paper's 50 questions");
    if (checks.length < 4 || checks.length > 5) at(`${checks.length} checks; 4 or 5`);
    if (checks.filter((c) => c.more).length < 2) at("fewer than 2 checks with a session to go back to");
    if (bankQuestionIds(o).length) at("uses a bank question");
    const prompts = new Set(own.flatMap((s) => flattenSession(s)).flatMap(({ slide }) => (slide.kind === "try" ? [slide.prompt] : [])));
    for (const c of checks) {
      if (c.reminder.length > 150) at(`reminder over 150 letters: ${c.skill}`);
      if (prompts.has(c.prompt)) at(`the sessions ask this already: ${c.skill}`);
      const back = /^MHT-CET (.+), session \d/.exec(c.more ?? "")?.[1];
      if (!back) continue;
      const then = taught.findIndex((x) => x.chapter === back && x.subject === o.subject);
      if (back === o.chapter || (then >= 0 && then >= here)) at(`${c.skill}: ${back} is not taught before this chapter`);
    }
    for (const x of slides) {
      if (x.kind === "idea") {
        if (x.points.length > 5) at(`over 5 points: ${x.title}`);
        for (const p of x.points) if (p.length > 130) at(`over 130 letters: ${p}`);
      }
      if ("picture" in x && x.picture) for (const l of labelsThatDoNotFit(x.picture)) at(`label does not fit or sits on another: ${l}`);
    }
    const json = JSON.stringify(slides);
    if (/[\u2014\u2013]| -- /.test(json)) at("a long dash");
    if (json.split("\\\\(").length !== json.split("\\\\)").length) at("maths not balanced");

    const mine = asked[o.chapter] ?? [];
    if (mine.length > 4) at(`${mine.length} repeated types; 4 at most`);
    const { data, error } = await db
      .from("homework_plan_groups")
      .select("label, sittings, homework_plans!inner(exams!inner(name)), homework_plan_group_questions!inner(question_id, questions!inner(chapters!inner(name, subjects!inner(name))))")
      .eq("homework_plans.exams.name", o.exam)
      .eq("homework_plan_group_questions.questions.chapters.name", o.chapter)
      .eq("homework_plan_group_questions.questions.chapters.subjects.name", o.subject);
    if (error) throw error;
    const groups = data as unknown as { label: string; sittings: string[]; homework_plan_group_questions: { question_id: string }[] }[];
    if (!mine.length && groups.some((g) => g.sittings.length >= 3)) at("ASKED is empty but the papers do repeat types");
    for (const a of mine) {
      const g = groups.find((x) => x.label === a.label);
      if (!g) {
        at(`no such type: ${a.label}`);
        continue;
      }
      const papers = new Set(g.sittings.map((s) => s.replace(/\*$/, ""))).size;
      if (papers !== a.papers) at(`${a.says}: ${papers} papers, not ${a.papers}`);
      const there = new Set(own[a.session - 1] ? bankQuestionIds(own[a.session - 1]) : []);
      if (!g.homework_plan_group_questions.some((x) => there.has(x.question_id))) {
        const right = own.filter((s) => bankQuestionIds(s).some((id) => g.homework_plan_group_questions.some((x) => x.question_id === id))).map((s) => s.number);
        at(`${a.says}: not in session ${a.session}, but in ${right.join(", ") || "none"}`);
      }
    }
    lines.push(`\n##### ${o.slug}`);
    slides.forEach((slide, i) => {
      lines.push(`[${i + 1}] ${slide.kind.toUpperCase()} ${JSON.stringify({ ...slide, picture: undefined, kind: undefined }).replaceAll("\\\\", "\\")}`);
      if ("picture" in slide && slide.picture) lines.push(`   PICTURE${slide.picture.withAnswer ? " (with the answer)" : ""}: ${pictureAlt(slide.picture)}`);
    });
    await sheet(out, o.slug, slides.flatMap((x, i) => ("picture" in x && x.picture ? [{ n: i + 1, picture: x.picture }] : [])));
  }
  const name = basename(file, ".ts");
  writeFileSync(`${out}/${name}.txt`, lines.join("\n"));
  console.log(faults.length ? faults.join("\n") : "no faults");
  console.log(`${openers.length} openers, ${faults.length} faults. Text: ${out}/${name}.txt; pictures: ${out}/<slug>.jpg`);
  process.exit(faults.length ? 1 : 0);
})();
