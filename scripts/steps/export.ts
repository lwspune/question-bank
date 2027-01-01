/**
 * Export questions for step-set drafting (migration 0374, Step by step on the
 * card). Read-only. Run from the MAIN checkout (it reads .env.local there):
 *
 *   npx tsx --tsconfig ../qb-steps/tsconfig.json ../qb-steps/scripts/steps/export.ts --batch=wave1 --exam="CBSE Class 12" --subject=Physics
 *   ... --slice=25     questions per slice (default 25)
 *   ... --limit=50     the first N questions only (a pilot)
 *   ... --chapter="Matrices"  only this chapter (repeatable)
 *   ... --replace      re-export an existing batch (refused once it holds drafts)
 *
 * Writes generated-papers/steps/<batch>/ (gitignored):
 *   questions-NNN.json  one slice each: the question, its options WITH the key,
 *                       its solution, its figure, the solution's hash and the
 *                       concept cards of its notes chapter (a check names one)
 *   images/             each figure, so a drafter can open it
 *   skipped.md          rows left out, and why (lib.ts exportSkip)
 * Order: by subject, chapter, id, so a slice reads as one topic; questions of
 * one passage stay in one slice.
 */
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { readAllPages } from "../../src/lib/supabase/readAllPages";
import { downloadImage } from "../../src/lib/storage/images";
import { solutionHash } from "../../src/lib/chat/boardAnswer";
import { NOTES_CHAPTERS } from "../../src/lib/notes/chapters";
import { compactNotesConcepts, notesConceptIndex } from "../../src/lib/chat/conceptSearch";
import { slices } from "../solutions/lib";
import { subjectWanted } from "../hints/lib";
import { chapterConcepts, exportSkip } from "./lib";

// Every concept card, from the notes source (the generated copy went 2026-12-26, ARCHITECTURE_SPEC.md 1.6).
let tree: ReturnType<typeof compactNotesConcepts> | null = null;
const conceptTree = () => (tree ??= compactNotesConcepts(notesConceptIndex(NOTES_CHAPTERS)));

type Row = {
  id: string;
  question_format: "mcq" | "numeric" | "subjective";
  publish_blocked: string | null;
  cancelled_note: string | null;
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
  options: { label: string; text: string; is_correct: boolean; image_url: string | null }[];
};

const SELECT =
  "id, question_format, publish_blocked, cancelled_note, solution, numeric_answer, numeric_answer_max, image_url, " +
  "solution_image_url, text, context, set_id, subject:subjects(name), chapter:chapters(name), options(label, text, is_correct, image_url)";

function args() {
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const batch = get("batch");
  if (!batch || !/^[a-z0-9-]+$/.test(batch)) throw new Error("--batch=<name> (lowercase letters, digits, dashes) is required");
  const exams = process.argv.filter((a) => a.startsWith("--exam=")).map((a) => a.slice(7));
  if (!exams.length) throw new Error('--exam="<exam name>" is required (repeatable)');
  const subjects = process.argv.filter((a) => a.startsWith("--subject=")).map((a) => a.slice(10));
  const chapters = process.argv.filter((a) => a.startsWith("--chapter=")).map((a) => a.slice(10));
  const limit = get("limit");
  return { batch, exams, subjects, chapters, slice: Number(get("slice") ?? 25), limit: limit ? Number(limit) : null };
}

type Db = SupabaseClient;

/** question ids -> the subtopic slugs of their concept tags (chunked: .in() puts ids in the URL). */
async function tagsOf(db: Db, ids: string[]): Promise<Map<string, string[]>> {
  const out = new Map<string, string[]>();
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await db.from("question_concept_tags").select("question_id, subtopic_slug").in("question_id", ids.slice(i, i + 200));
    if (error) throw new Error(error.message);
    for (const t of (data ?? []) as { question_id: string; subtopic_slug: string }[]) {
      const list = out.get(t.question_id) ?? [];
      if (!list.includes(t.subtopic_slug)) list.push(t.subtopic_slug);
      out.set(t.question_id, list);
    }
  }
  return out;
}

/** Ids that already have a set. Before 0374 is applied the table is not there: none have. */
async function withSteps(db: Db, ids: string[]): Promise<Set<string>> {
  const out = new Set<string>();
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await db.from("question_steps").select("question_id").in("question_id", ids.slice(i, i + 200));
    if (error) {
      if (/question_steps/.test(error.message)) return out;
      throw new Error(error.message);
    }
    for (const r of (data ?? []) as { question_id: string }[]) out.add(r.question_id);
  }
  return out;
}

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const { batch, exams, subjects, chapters, slice, limit } = args();
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const dir = join(process.cwd(), "generated-papers", "steps", batch);
  if (existsSync(dir) && readdirSync(dir).length) {
    if (!process.argv.includes("--replace")) throw new Error(`${dir} already exists: pick a new --batch, or pass --replace`);
    const drafts = readdirSync(dir).filter((f) => f.startsWith("drafts-"));
    if (drafts.length) throw new Error(`refusing --replace: ${dir} holds drafts (${drafts.length})`);
    rmSync(dir, { recursive: true });
  }
  mkdirSync(join(dir, "images"), { recursive: true });

  const picked: (Row & { exam: string; tags: string[] })[] = [];
  const skipped: string[] = [];
  for (const exam of exams) {
    const { data: e, error } = await db.from("exams").select("id").eq("name", exam).single();
    if (error || !e) throw new Error(`exam "${exam}" not found`);
    const all = await readAllPages<Row>(
      (f, t) =>
        db.from("questions").select(SELECT).eq("exam_id", (e as { id: string }).id).eq("visibility", "PUBLIC").order("id").range(f, t) as unknown as PromiseLike<{
          data: Row[] | null;
          error: { message: string } | null;
        }>
    );
    const rows = all.filter(
      (r) => subjectWanted(r.subject?.name ?? null, subjects) && (!chapters.length || chapters.includes(r.chapter?.name ?? ""))
    );
    const ids = rows.map((r) => r.id);
    const [tags, done] = await Promise.all([tagsOf(db, ids), withSteps(db, ids)]);
    const ok: (Row & { exam: string; tags: string[] })[] = [];
    for (const r of rows) {
      const why = exportSkip({ ...r, hasSteps: done.has(r.id) });
      if (why) skipped.push(`| ${r.id} | ${exam} | ${r.subject?.name ?? ""} | ${why} |`);
      else ok.push({ ...r, exam, tags: tags.get(r.id) ?? [] });
    }
    ok.sort(
      (a, b) =>
        (a.subject?.name ?? "").localeCompare(b.subject?.name ?? "") ||
        (a.chapter?.name ?? "").localeCompare(b.chapter?.name ?? "") ||
        a.id.localeCompare(b.id)
    );
    picked.push(...ok);
    console.log(`${exam}: ${rows.length} PUBLIC in the subjects · ${ok.length} to draft · ${rows.length - ok.length} left out`);
  }
  const chosen = limit ? picked.slice(0, limit) : picked;

  const parts = slices(chosen, slice);
  let images = 0;
  const failed: string[] = [];
  // Storage answers a passing 503 now and then: retry, then mark the figure
  // unavailable so the drafter skips the question rather than guess at it.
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
  let noConcepts = 0;
  for (const [i, part] of parts.entries()) {
    const out = [];
    for (const r of part) {
      const concepts = [...chapterConcepts(conceptTree(), r.tags).entries()].map(([key, name]) => ({ key, name }));
      if (!concepts.length) noConcepts++;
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
            ? (
                await Promise.all(
                  r.options.map(async (o) => ({
                    label: o.label.toUpperCase(),
                    text: o.text,
                    correct: o.is_correct,
                    // Students see these pictures; without them a drafter calls the options "missing" (23 questions, 2027-01-01).
                    ...(o.image_url ? { image: await download(o.image_url, `${r.id}-${o.label.toLowerCase()}`) } : {}),
                  }))
                )
              ).sort((a, b) => a.label.localeCompare(b.label))
            : [],
        numericAnswer: r.question_format === "numeric" ? r.numeric_answer : null,
        numericAnswerMax: r.question_format === "numeric" ? r.numeric_answer_max : null,
        solution: r.solution,
        solutionHash: solutionHash(r.solution!),
        image: r.image_url ? await download(r.image_url, r.id) : null,
        solutionImage: r.solution_image_url ? await download(r.solution_image_url, `${r.id}-solution`) : null,
        concepts,
      });
    }
    writeFileSync(join(dir, `questions-${String(i + 1).padStart(3, "0")}.json`), JSON.stringify(out, null, 2));
  }
  writeFileSync(join(dir, "skipped.md"), `# Skipped at export: ${batch}\n\n| id | exam | subject | why |\n|---|---|---|---|\n${skipped.join("\n")}\n`);
  if (failed.length) writeFileSync(join(dir, "images-failed.md"), failed.join("\n") + "\n");
  console.log(
    `batch ${batch}: ${chosen.length} questions in ${parts.length} slice(s), ${images} image(s) (${failed.length} unavailable), ` +
      `${noConcepts} with no notes concepts, ${skipped.length} left out -> ${dir}`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
