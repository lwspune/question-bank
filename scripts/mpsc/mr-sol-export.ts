/**
 * Export the MPSC Group B & C Prelims questions whose Marathi copy has no
 * solution, for writing Marathi solutions (scripts/mpsc/MR_SOLUTIONS.md). Read-only.
 *
 *   cd <main checkout> && npx tsx <this file> [--exam="MPSC Group B & C Prelims"] [--slice=50] [--folder=mpsc-mr]
 *
 * Writes generated-papers/solutions/mpsc-mr/questions-NN.json (gitignored), one
 * slice each, ordered by subject then chapter so a slice reads as one topic, and
 * a passage's questions kept together. Refuses to overwrite a folder that already
 * holds drafts: re-exporting would renumber the slices under them.
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { readAllPages } from "../../src/lib/supabase/readAllPages";
import { slices } from "../solutions/lib";
import { batchFolder, mrSkipReason, type MrRow } from "./mrSolutions";

type Raw = {
  id: string;
  visibility: string;
  publish_blocked: string | null;
  cancelled_note: string | null;
  solution: string | null;
  text: string;
  context: string | null;
  set_id: string | null;
  image_url: string | null;
  subject: { name: string } | null;
  chapter: { name: string } | null;
  question_translations: { lang: string; text: string; context: string | null; solution: string | null }[];
  options: { id: string; label: string; text: string; is_correct: boolean; option_translations: { lang: string; text: string }[] }[];
};

const SELECT =
  "id, visibility, publish_blocked, cancelled_note, solution, text, context, set_id, image_url, " +
  "subject:subjects(name), chapter:chapters(name), question_translations(lang, text, context, solution), " +
  "options(id, label, text, is_correct, option_translations(lang, text))";

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const examName = get("exam") ?? "MPSC Group B & C Prelims";
  const size = Number(get("slice") ?? 50);
  const dir = join(process.cwd(), "generated-papers", "solutions", batchFolder(get("folder")));
  if (existsSync(dir) && readdirSync(dir).some((f) => f.startsWith("drafts-"))) {
    throw new Error(`${dir} already holds drafts: re-exporting would renumber the slices under them`);
  }
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const { data: exam, error } = await db.from("exams").select("id").eq("name", examName).single();
  if (error || !exam) throw new Error(`no exam named ${examName}`);

  const raw = await readAllPages<Raw>((f, t) =>
    db.from("questions").select(SELECT).eq("exam_id", exam.id).eq("visibility", "PUBLIC").order("id").range(f, t).returns<Raw[]>()
  );
  const mrOf = (r: Raw) => r.question_translations.find((t) => t.lang === "mr") ?? null;
  const take = raw.filter((r) => {
    const mr = mrOf(r);
    const row: MrRow = { ...r, mr: mr && { text: mr.text, solution: mr.solution }, options: r.options };
    return mrSkipReason(row) === null;
  });
  take.sort(
    (a, b) =>
      (a.subject?.name ?? "").localeCompare(b.subject?.name ?? "") ||
      (a.chapter?.name ?? "").localeCompare(b.chapter?.name ?? "") ||
      a.id.localeCompare(b.id)
  );

  mkdirSync(dir, { recursive: true });
  const parts = slices(take, size);
  parts.forEach((part, i) => {
    const out = part.map((r) => {
      const mr = mrOf(r)!;
      const opts = [...r.options].sort((a, b) => a.label.localeCompare(b.label));
      return {
        id: r.id,
        subject: r.subject?.name ?? null,
        chapter: r.chapter?.name ?? null,
        key: opts.find((o) => o.is_correct)!.label,
        hasImage: !!r.image_url,
        mr: {
          context: mr.context ?? undefined,
          text: mr.text,
          options: opts.map((o) => `(${o.label}) ${o.option_translations.find((t) => t.lang === "mr")?.text ?? o.text}`),
        },
        en: {
          context: r.context ?? undefined,
          text: r.text,
          options: opts.map((o) => `(${o.label}) ${o.text}`),
          solution: r.solution,
        },
      };
    });
    writeFileSync(join(dir, `questions-${String(i + 1).padStart(2, "0")}.json`), JSON.stringify(out, null, 1));
  });
  const bySubject = new Map<string, number>();
  for (const r of take) bySubject.set(r.subject?.name ?? "?", (bySubject.get(r.subject?.name ?? "?") ?? 0) + 1);
  console.log(`${examName}: ${raw.length} PUBLIC, ${take.length} to write, ${parts.length} slices -> ${dir}`);
  for (const [s, n] of bySubject) console.log(`  ${s}: ${n}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
