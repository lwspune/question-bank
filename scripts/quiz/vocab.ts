/**
 * CLI: build the daily easy vocab quizzes (migration 0342) from NDA's easy
 * Synonym and Antonym past questions, publish them and put them in the daily
 * Instagram rotation (lib/quiz/today.ts). Pure core: src/lib/quiz/vocab.ts.
 *
 * Run:  npm run quiz:vocab                # DRY RUN: what it would build, writes nothing
 *       npm run quiz:vocab -- --apply     # write atoms + quizzes, public + in the rotation
 *
 * Safe to repeat: a question already in a vocab quiz is never used again (atom
 * key pyq:<question id> is UNIQUE), and new quizzes number on from the highest.
 * Re-run after NDA English is ingested for a new sitting to add more quizzes.
 * Not pushed to nda-tracker: these exist for the public funnel only.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { createHash } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { slugToUuid } from "../../src/lib/quiz/quizPayload";
import {
  buildNotesWordIndex,
  notesTargetFor,
  planVocabQuizzes,
  toVocabAtom,
  vocabQuizSlug,
  vocabQuizTitle,
  VOCAB_QUIZ_SLUG_PREFIX,
  type VocabAtom,
  type VocabKind,
  type VocabSource,
} from "../../src/lib/quiz/vocab";
import { CDSEN_VOCAB_NOTES } from "../../src/app/notes/cds-english/vocabulary/_data";

const QUIZ_SIZE = 5;
const KIND_OF_SUBTOPIC: Record<string, VocabKind> = { Synonyms: "synonym", Antonyms: "antonym" };

function loadEnvLocal() {
  const local = path.join(process.cwd(), ".env.local");
  if (fs.existsSync(local)) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require("dotenv").config({ path: local, override: true });
  }
}

async function subtopicIds(db: SupabaseClient): Promise<Map<string, VocabKind>> {
  const { data: exam } = await db.from("exams").select("id").eq("name", "NDA").single();
  const { data: subjects } = await db.from("subjects").select("id").eq("exam_id", exam!.id).ilike("name", "%english%");
  const { data: chapters } = await db
    .from("chapters")
    .select("id")
    .in("subject_id", (subjects ?? []).map((s) => s.id))
    .eq("name", "Vocabulary");
  const { data: subtopics, error } = await db
    .from("subtopics")
    .select("id, name")
    .in("chapter_id", (chapters ?? []).map((c) => c.id))
    .in("name", Object.keys(KIND_OF_SUBTOPIC));
  if (error || !subtopics?.length) throw new Error(`NDA English Vocabulary subtopics not found: ${error?.message ?? "none"}`);
  return new Map(subtopics.map((s) => [s.id as string, KIND_OF_SUBTOPIC[s.name as string]]));
}

async function readSources(db: SupabaseClient, kinds: Map<string, VocabKind>): Promise<VocabSource[]> {
  const out: VocabSource[] = [];
  const PAGE = 1000;
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await db
      .from("questions")
      .select("id, subtopic_id, text, context, cancelled_note, options(label, text, is_correct)")
      .in("subtopic_id", [...kinds.keys()])
      .eq("visibility", "PUBLIC")
      .eq("question_kind", "pyq")
      .eq("difficulty", "EASY")
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) throw new Error(`read questions failed: ${error.message}`);
    for (const q of data ?? []) {
      out.push({
        id: q.id as string,
        kind: kinds.get(q.subtopic_id as string)!,
        text: q.text as string,
        context: (q.context as string) ?? null,
        cancelled: !!q.cancelled_note,
        options: ((q.options ?? []) as { label: string; text: string; is_correct: boolean }[]).map((o) => ({
          label: o.label,
          text: o.text,
          isCorrect: o.is_correct,
        })),
      });
    }
    if (!data || data.length < PAGE) break;
  }
  return out;
}

async function usedQuestionIds(db: SupabaseClient): Promise<Set<string>> {
  const { data, error } = await db.from("quiz_atoms").select("atom_key").eq("source_kind", "pyq").limit(5000);
  if (error) throw new Error(`read pyq atoms failed: ${error.message}`);
  return new Set((data ?? []).map((r) => (r.atom_key as string).slice("pyq:".length)));
}

async function nextQuizNumber(db: SupabaseClient): Promise<number> {
  const { data, error } = await db.from("quizzes").select("slug").like("slug", `${VOCAB_QUIZ_SLUG_PREFIX}%`);
  if (error) throw new Error(`read vocab quizzes failed: ${error.message}`);
  return (data ?? []).reduce((m, r) => Math.max(m, parseInt(/-(\d+)$/.exec(r.slug as string)?.[1] ?? "0", 10)), 0) + 1;
}

function fingerprint(a: VocabAtom): string {
  return createHash("sha1").update(JSON.stringify([a.stem, a.options, a.answer])).digest("hex");
}

async function writeQuiz(db: SupabaseClient, n: number, atoms: VocabAtom[], index: ReturnType<typeof buildNotesWordIndex>) {
  const now = new Date().toISOString();
  const atomRows = atoms.map((a) => {
    const target = notesTargetFor(a.word, index);
    return {
      atom_key: a.atomKey,
      exam: "NDA",
      subject_route: target.subjectRoute,
      chapter_slug: target.chapterSlug,
      subtopic_slug: target.subtopicSlug,
      concept_slug: target.conceptSlug,
      source_kind: "pyq",
      source_index: 0,
      stem: a.stem,
      correct: a.correct,
      options: a.options,
      answer: a.answer,
      status: "verified", // UPSC's own question and key
      verified_at: now,
      looks_mcq_clean: true,
      source_fingerprint: fingerprint(a),
      time_estimate_sec: 30,
      theme: "vocab",
    };
  });
  const { data: inserted, error: aErr } = await db.from("quiz_atoms").insert(atomRows).select("id, atom_key");
  if (aErr) throw new Error(`quiz ${n}: insert atoms failed: ${aErr.message}`);
  const idOf = new Map((inserted ?? []).map((r) => [r.atom_key as string, r.id as string]));

  const slug = vocabQuizSlug(n);
  const id = slugToUuid(slug);
  const { error: qErr } = await db.from("quizzes").insert({
    id,
    slug,
    exam: "NDA",
    subject: "English",
    title: vocabQuizTitle(n),
    chapter: "Vocabulary",
    theme: "vocab",
    status: "published",
    public_slug: slug,
    daily_rotation: true,
    questions: atoms.map((a, i) => ({ position: i + 1, stem: a.stem, options: a.options, answer: a.answer, conceptSlug: null })),
  });
  if (qErr) {
    await db.from("quiz_atoms").delete().in("id", [...idOf.values()]);
    throw new Error(`quiz ${n}: insert quiz failed: ${qErr.message}`);
  }
  const { error: mErr } = await db
    .from("quiz_atoms_map")
    .insert(atoms.map((a, i) => ({ quiz_id: id, atom_id: idOf.get(a.atomKey)!, position: i + 1 })));
  if (mErr) {
    await db.from("quizzes").delete().eq("id", id);
    await db.from("quiz_atoms").delete().in("id", [...idOf.values()]);
    throw new Error(`quiz ${n}: insert map failed: ${mErr.message}`);
  }
}

async function main() {
  loadEnvLocal();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase env missing (NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)");
  const apply = process.argv.includes("--apply");
  const db = createClient(url, key, { auth: { persistSession: false } });

  const sources = await readSources(db, await subtopicIds(db));
  const atoms = sources.map(toVocabAtom).filter((a): a is VocabAtom => a !== null);
  const used = await usedQuestionIds(db);
  const fresh = atoms.filter((a) => !used.has(a.questionId));
  const quizzes = planVocabQuizzes(fresh, QUIZ_SIZE);
  const index = buildNotesWordIndex(CDSEN_VOCAB_NOTES);
  const start = await nextQuizNumber(db);

  const linked = quizzes.flat().filter((a) => notesTargetFor(a.word, index).subtopicSlug).length;
  console.log(`Easy NDA Synonym/Antonym questions: ${sources.length}; clean: ${atoms.length}; already in a quiz: ${atoms.length - fresh.length}`);
  console.log(`Quizzes to build: ${quizzes.length} of ${QUIZ_SIZE} (${vocabQuizSlug(start)} on); ${fresh.length - quizzes.length * QUIZ_SIZE} question(s) wait for more`);
  console.log(`Words with their own CDS notes entry: ${linked} of ${quizzes.length * QUIZ_SIZE} (the rest link to the Vocabulary page)`);
  if (quizzes[0]) {
    console.log(`\n${vocabQuizTitle(start)}:`);
    for (const a of quizzes[0]) console.log(`  ${a.stem}\n    ${Object.entries(a.options).map(([l, t]) => `${l}) ${t}`).join("  ")}   key ${a.answer}`);
  }

  if (!apply) {
    console.log("\nDry run: nothing written. Add -- --apply to write.");
    return;
  }
  for (let i = 0; i < quizzes.length; i++) {
    await writeQuiz(db, start + i, quizzes[i], index);
  }
  console.log(`\nWrote ${quizzes.length} quizzes, public and in the daily rotation.`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
