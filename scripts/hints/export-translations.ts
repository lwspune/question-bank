/**
 * Export hinted questions for TRANSLATING their hint into the question's
 * second print language (migration 0372). Read-only. Run from the MAIN
 * checkout (it reads .env.local there):
 *
 *   npx tsx ../qb-hints-tr/scripts/hints/export-translations.ts --batch=tr1 --exam="NDA" --exam="SSC CGL"
 *   ... --slice=60     questions per slice (default 60)
 *
 * Takes every PUBLIC question of those exams whose English row has a hint and
 * whose Hindi or Marathi translation has none. Writes
 * generated-papers/hints/<batch>/questions-NNN.json (gitignored): the English
 * question, options with the key, and hint, beside the translated stem and
 * options, so the translator uses the translation's own terms. No figures: the
 * English hint was already written against them. Brief: HINT_TR_BRIEF.md.
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { readAllPages } from "../../src/lib/supabase/readAllPages";
import { slices } from "../solutions/lib";
import { HINT_TR_LANGS } from "./lib";

type Row = {
  question_id: string;
  lang: string;
  text: string;
  context: string | null;
  hint: string | null;
  questions: {
    exam_id: string;
    hint: string | null;
    text: string;
    context: string | null;
    question_format: "mcq" | "numeric" | "subjective";
    numeric_answer: number | null;
    visibility: string;
    subject: { name: string } | null;
    chapter: { name: string } | null;
    options: { label: string; text: string; is_correct: boolean; option_translations: { lang: string; text: string }[] }[];
  };
};

const SELECT =
  "question_id, lang, text, context, hint, questions!inner(exam_id, hint, text, context, question_format, numeric_answer, visibility, " +
  "subject:subjects(name), chapter:chapters(name), options(label, text, is_correct, option_translations(lang, text)))";

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const batch = get("batch");
  if (!batch || !/^[a-z0-9-]+$/.test(batch)) throw new Error("--batch=<name> is required");
  const exams = process.argv.filter((a) => a.startsWith("--exam=")).map((a) => a.slice(7));
  if (!exams.length) throw new Error('--exam="<exam name>" is required (repeatable)');
  const size = Number(get("slice") ?? 60);
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const dir = join(process.cwd(), "generated-papers", "hints", batch);
  if (existsSync(dir) && readdirSync(dir).length) throw new Error(`${dir} already exists: pick a new --batch`);
  mkdirSync(dir, { recursive: true });

  const picked: (Row & { exam: string })[] = [];
  for (const exam of exams) {
    const { data: e, error } = await db.from("exams").select("id").eq("name", exam).single();
    if (error || !e) throw new Error(`exam "${exam}" not found`);
    const rows = await readAllPages<Row>(
      (f, t) =>
        db
          .from("question_translations")
          .select(SELECT)
          .in("lang", [...HINT_TR_LANGS])
          .is("hint", null)
          .eq("questions.exam_id", e.id)
          .eq("questions.visibility", "PUBLIC")
          .not("questions.hint", "is", null)
          .order("question_id")
          .range(f, t) as unknown as PromiseLike<{ data: Row[] | null; error: { message: string } | null }>
    );
    rows.sort(
      (a, b) =>
        (a.questions.subject?.name ?? "").localeCompare(b.questions.subject?.name ?? "") ||
        (a.questions.chapter?.name ?? "").localeCompare(b.questions.chapter?.name ?? "") ||
        a.question_id.localeCompare(b.question_id)
    );
    picked.push(...rows.map((r) => ({ ...r, exam })));
    console.log(`${exam}: ${rows.length} to translate`);
  }

  // slices() keeps a passage's questions together by set_id; here every row is its own unit.
  const parts = slices(picked.map((r) => ({ ...r, id: r.question_id, set_id: null })), size);
  for (const [i, part] of parts.entries()) {
    const out = part.map((r) => {
      const q = r.questions;
      return {
        id: r.question_id,
        lang: r.lang,
        exam: r.exam,
        subject: q.subject?.name ?? null,
        chapter: q.chapter?.name ?? null,
        format: q.question_format,
        english: {
          context: q.context,
          text: q.text,
          options: q.options
            .map((o) => ({ label: o.label.toUpperCase(), text: o.text, correct: o.is_correct }))
            .sort((a, b) => a.label.localeCompare(b.label)),
          numericAnswer: q.question_format === "numeric" ? q.numeric_answer : null,
          hint: q.hint,
        },
        translated: {
          context: r.context,
          text: r.text,
          options: Object.fromEntries(
            q.options
              .map((o) => [o.label.toUpperCase(), o.option_translations.find((t) => t.lang === r.lang)?.text ?? null] as const)
              .filter(([, t]) => t !== null)
              .sort(([a], [b]) => a.localeCompare(b))
          ),
        },
      };
    });
    writeFileSync(join(dir, `questions-${String(i + 1).padStart(3, "0")}.json`), JSON.stringify(out, null, 2));
  }
  console.log(`batch ${batch}: ${picked.length} questions in ${parts.length} slice(s) -> ${dir}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
