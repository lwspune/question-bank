/**
 * Export questions for hint drafting (migration 0370, the card's Hint button).
 * Read-only. Run from the MAIN checkout (it reads .env.local there):
 *
 *   npx tsx ../qb-hints/scripts/hints/export.ts --batch=wave1 --exam="JEE Mains" --exam="Maharashtra HSC Class 12"
 *   ... --subject="Quantitative Aptitude"   only these subjects (repeatable; default every subject)
 *   ... --slice=60     questions per slice (default 60)
 *   ... --replace      re-export an existing batch (refused once it holds drafts)
 *
 * Writes generated-papers/hints/<batch>/ (gitignored):
 *   questions-NNN.json  one slice each: the question, its options WITH the key,
 *                       its solution and its figure. A hint drafter needs the key
 *                       and solution: the hint must point the right way without
 *                       saying where it lands. (Unlike solutions, this is not blind.)
 *   images/             each question's figure, so a drafter can open it
 *   skipped.md          rows left out, and why
 *
 * A row is left out when it already has a hint, is cancelled or publish-blocked,
 * or has no key (an MCQ without exactly one correct option, a numeric with no
 * answer): a hint there could point nowhere. Order: by exam, subject, chapter,
 * so a slice reads as one topic. Questions of one passage stay in one slice.
 */
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { readAllPages } from "../../src/lib/supabase/readAllPages";
import { downloadImage } from "../../src/lib/storage/images";
import { slices } from "../solutions/lib";
import { subjectWanted } from "./lib";

type Row = {
  id: string;
  question_format: "mcq" | "numeric" | "subjective";
  publish_blocked: string | null;
  cancelled_note: string | null;
  hint: string | null;
  solution: string | null;
  numeric_answer: number | null;
  numeric_answer_max: number | null;
  image_url: string | null;
  solution_image_url: string | null;
  text: string;
  context: string | null;
  set_id: string | null;
  subject: { name: string } | null;
  chapter: { name: string } | null;
  options: { label: string; text: string; is_correct: boolean }[];
};

const SELECT =
  "id, question_format, publish_blocked, cancelled_note, hint, solution, numeric_answer, numeric_answer_max, image_url, " +
  "solution_image_url, text, context, set_id, subject:subjects(name), chapter:chapters(name), options(label, text, is_correct)";

function args() {
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const batch = get("batch");
  if (!batch || !/^[a-z0-9-]+$/.test(batch)) throw new Error("--batch=<name> (lowercase letters, digits, dashes) is required");
  const exams = process.argv.filter((a) => a.startsWith("--exam=")).map((a) => a.slice(7));
  if (!exams.length) throw new Error('--exam="<exam name>" is required (repeatable)');
  const subjects = process.argv.filter((a) => a.startsWith("--subject=")).map((a) => a.slice(10));
  return { batch, exams, subjects, slice: Number(get("slice") ?? 60) };
}

function skipReason(r: Row): string | null {
  if (r.hint?.trim()) return "already has a hint";
  if (r.publish_blocked) return "publish blocked";
  if (r.cancelled_note) return "cancelled or withdrawn";
  if (r.question_format === "mcq" && r.options.filter((o) => o.is_correct).length !== 1) return "MCQ without exactly one correct option";
  if (r.question_format === "numeric" && r.numeric_answer === null) return "numeric without an answer";
  if (r.question_format === "subjective" && !r.solution?.trim()) return "written question without a model answer";
  return null;
}

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const { batch, exams, subjects, slice } = args();
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const dir = join(process.cwd(), "generated-papers", "hints", batch);
  if (existsSync(dir) && readdirSync(dir).length) {
    if (!process.argv.includes("--replace")) throw new Error(`${dir} already exists: pick a new --batch, or pass --replace`);
    const drafts = readdirSync(dir).filter((f) => f.startsWith("drafts-"));
    if (drafts.length) throw new Error(`refusing --replace: ${dir} holds drafts (${drafts.length})`);
    rmSync(dir, { recursive: true });
  }
  mkdirSync(join(dir, "images"), { recursive: true });

  const picked: (Row & { exam: string })[] = [];
  const skipped: string[] = [];
  for (const exam of exams) {
    const { data: e, error } = await db.from("exams").select("id").eq("name", exam).single();
    if (error || !e) throw new Error(`exam "${exam}" not found`);
    const rows = await readAllPages<Row>(
      (f, t) =>
        db.from("questions").select(SELECT).eq("exam_id", e.id).eq("visibility", "PUBLIC").order("id").range(f, t) as unknown as PromiseLike<{
          data: Row[] | null;
          error: { message: string } | null;
        }>
    );
    const ok: Row[] = [];
    for (const r of rows) {
      if (!subjectWanted(r.subject?.name ?? null, subjects)) continue;
      const why = skipReason(r);
      if (why) skipped.push(`| ${r.id} | ${exam} | ${why} |`);
      else ok.push(r);
    }
    ok.sort(
      (a, b) =>
        (a.subject?.name ?? "").localeCompare(b.subject?.name ?? "") ||
        (a.chapter?.name ?? "").localeCompare(b.chapter?.name ?? "") ||
        a.id.localeCompare(b.id)
    );
    picked.push(...ok.map((r) => ({ ...r, exam })));
    console.log(`${exam}: ${rows.length} PUBLIC · ${ok.length} to hint · ${rows.length - ok.length} left out`);
  }

  const parts = slices(picked, slice);
  let images = 0;
  const failed: string[] = [];
  // Storage answers a passing 503 now and then (2026-12-23): retry, and if a
  // figure still will not come, mark it so the drafter skips that question
  // rather than writing a hint for a figure it never saw.
  const download = async (url: string, name: string): Promise<string | "unavailable"> => {
    const ext = url.match(/\.(png|jpe?g|gif|webp|svg)(?:\?|$)/i)?.[1] ?? "png";
    const path = join(dir, "images", `${name}.${ext}`);
    for (let attempt = 1; attempt <= 4; attempt++) {
      try {
        writeFileSync(path, await downloadImage(db, url));
        images++;
        return path;
      } catch (e) {
        if (attempt === 4) {
          failed.push(`${name}: ${(e as Error).message}`);
          return "unavailable";
        }
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
    return "unavailable";
  };
  for (const [i, part] of parts.entries()) {
    const out = [];
    for (const r of part) {
      out.push({
        id: r.id,
        exam: r.exam,
        subject: r.subject?.name ?? null,
        chapter: r.chapter?.name ?? null,
        format: r.question_format,
        context: r.context,
        text: r.text,
        options:
          r.question_format === "mcq"
            ? r.options.map((o) => ({ label: o.label.toUpperCase(), text: o.text, correct: o.is_correct })).sort((a, b) => a.label.localeCompare(b.label))
            : [],
        numericAnswer: r.question_format === "numeric" ? r.numeric_answer : null,
        numericAnswerMax: r.question_format === "numeric" ? r.numeric_answer_max : null,
        solution: r.solution,
        image: r.image_url ? await download(r.image_url, r.id) : null,
        solutionImage: r.solution_image_url ? await download(r.solution_image_url, `${r.id}-solution`) : null,
      });
    }
    writeFileSync(join(dir, `questions-${String(i + 1).padStart(3, "0")}.json`), JSON.stringify(out, null, 2));
  }
  writeFileSync(join(dir, "skipped.md"), `# Skipped at export: ${batch}\n\n| id | exam | why |\n|---|---|---|\n${skipped.join("\n")}\n`);
  if (failed.length) writeFileSync(join(dir, "images-failed.md"), failed.join("\n") + "\n");
  console.log(`batch ${batch}: ${picked.length} questions in ${parts.length} slice(s), ${images} image(s) (${failed.length} unavailable), ${skipped.length} left out -> ${dir}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
