/**
 * Build a wrong-option-reasons batch (QUESTION_PAGES_SPEC.md 8.6, 8.8): the
 * most-missed PUBLIC MCQs, counted by STUDENTS (a student once per option,
 * staff left out; the lesson of migration 0307: one student re-answering in
 * drill is not "most students"). Read-only.
 *
 *   npx tsx scripts/option-reasons/build-batch.ts --name=calibration-1 [--size=200] [--slices=6] [--min=5] [--exclude=calibration-1,batch-2]
 *
 * --exclude names earlier batches whose manifests list questions already done (settled or held out).
 *
 * Writes:
 *   scripts/option-reasons/batches/<name>.manifest.json  (committed: ids, content_hash, picks per option)
 *   generated-papers/option-reasons/<name>/slice-N.json  (the agents' briefs: stem, options, key, solution, picks)
 *
 * Questions with a figure (question or option image) are left out and counted:
 * an agent cannot see the figure, so its reasons would be guesses.
 * Needs SUPABASE_DB_URL in the environment.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Client } from "pg";

function arg(name: string, fallback: string): string {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
}

const NAME = arg("name", "");
const SIZE = Number(arg("size", "200"));
const SLICES = Number(arg("slices", "6"));
const MIN = Number(arg("min", "5"));
const EXCLUDE = arg("exclude", "").split(",").filter(Boolean);

const SQL = `
with staff as (select user_id from platform_admins union select user_id from org_members),
picks as (
  select aa.question_id qid, aa.selected_label lab, ma.user_id uid
    from attempt_answers aa join mock_attempts ma on ma.id = aa.attempt_id
   where aa.selected_label is not null
  union
  select ua.ref_id::uuid, ua.metadata->>'chose', ua.user_id
    from user_activity ua
   where ua.kind = 'answer_wrong' and ua.metadata ? 'chose' and ua.ref_id ~ '^[0-9a-f-]{36}$'),
wrong as (
  select p.qid, p.lab, count(distinct p.uid) students
    from picks p
    join options o on o.question_id = p.qid and o.label::text = p.lab and not o.is_correct
   where p.uid not in (select user_id from staff)
   group by p.qid, p.lab),
-- A question's count is its DISTINCT students: one who picked B and later C is one student.
per_q as (
  select p.qid, count(distinct p.uid)::int students
    from picks p
    join options o on o.question_id = p.qid and o.label::text = p.lab and not o.is_correct
   where p.uid not in (select user_id from staff)
   group by p.qid)
select q.id, q.content_hash, q.text, q.context, q.solution, q.image_url, q.pyq_year, q.question_number,
       e.name exam, s.name subject, c.name chapter, st.name subtopic, pq.students,
       (select json_agg(json_build_object('label', o.label, 'text', o.text, 'is_correct', o.is_correct, 'image_url', o.image_url) order by o.label)
          from options o where o.question_id = q.id) options,
       (select json_object_agg(w.lab, w.students) from wrong w where w.qid = q.id) picks
  from per_q pq
  join questions q on q.id = pq.qid
  join exams e on e.id = q.exam_id
  join subjects s on s.id = q.subject_id
  join chapters c on c.id = q.chapter_id
  left join subtopics st on st.id = q.subtopic_id
 where q.visibility = 'PUBLIC' and q.question_format = 'mcq' and q.cancelled_note is null
   and pq.students >= $1
 order by pq.students desc, q.id
`;

type Row = {
  id: string;
  content_hash: string;
  text: string;
  context: string | null;
  solution: string | null;
  image_url: string | null;
  pyq_year: number | null;
  question_number: string | null;
  exam: string;
  subject: string;
  chapter: string;
  subtopic: string | null;
  students: number;
  options: { label: string; text: string; is_correct: boolean; image_url: string | null }[];
  picks: Record<string, number> | null;
};

async function main() {
  if (!NAME || !/^[a-z0-9-]+$/.test(NAME)) throw new Error("--name=<batch> is required (lowercase, digits, hyphens)");
  const url = process.env.SUPABASE_DB_URL;
  if (!url) throw new Error("SUPABASE_DB_URL is not set");
  const db = new Client({ connectionString: url });
  await db.connect();
  try {
    await db.query("set transaction read only").catch(() => undefined);
    const { rows } = await db.query<Row>(SQL, [MIN]);
    const withFigure = rows.filter((r) => r.image_url || r.options.some((o) => o.image_url));
    const done = new Set<string>();
    for (const b of EXCLUDE) {
      const m = JSON.parse(readFileSync(join("scripts", "option-reasons", "batches", `${b}.manifest.json`), "utf8")) as { questions: { id: string }[] };
      for (const q of m.questions) done.add(q.id);
    }
    const usable = rows.filter((r) => !withFigure.includes(r) && !done.has(r.id));
    const batch = usable.slice(0, SIZE);

    const manifest = {
      name: NAME,
      built: new Date().toISOString(),
      rule: `PUBLIC MCQs, not cancelled, ${MIN}+ students with a wrong pick (staff out), most first; no figure`,
      pool: { qualifying: rows.length, withFigureSkipped: withFigure.length, alreadyDone: done.size, excluded: EXCLUDE, usable: usable.length },
      questions: batch.map((r) => ({ id: r.id, content_hash: r.content_hash, exam: r.exam, subject: r.subject, students: r.students, picks: r.picks ?? {} })),
    };
    const batchDir = join("scripts", "option-reasons", "batches");
    mkdirSync(batchDir, { recursive: true });
    writeFileSync(join(batchDir, `${NAME}.manifest.json`), JSON.stringify(manifest, null, 2) + "\n");

    // Slices keep a subject together where they can, so one agent reasons in one subject at a time.
    const ordered = [...batch].sort((a, b) => `${a.exam} ${a.subject}`.localeCompare(`${b.exam} ${b.subject}`) || b.students - a.students);
    const per = Math.ceil(ordered.length / SLICES);
    const outDir = join("generated-papers", "option-reasons", NAME);
    mkdirSync(outDir, { recursive: true });
    for (let s = 0; s < SLICES; s++) {
      const part = ordered.slice(s * per, (s + 1) * per);
      if (!part.length) continue;
      const brief = part.map((r) => ({
        question_id: r.id,
        content_hash: r.content_hash,
        exam: r.exam,
        subject: r.subject,
        chapter: r.chapter,
        subtopic: r.subtopic,
        sitting: [r.pyq_year, r.question_number ? `Q${r.question_number}` : null].filter(Boolean).join(" "),
        context: r.context,
        stem: r.text,
        options: r.options.map((o) => ({ label: o.label, text: o.text, is_key: o.is_correct })),
        solution: r.solution,
        students_per_wrong_option: r.picks ?? {},
      }));
      writeFileSync(join(outDir, `slice-${s + 1}.json`), JSON.stringify(brief, null, 2) + "\n");
    }

    const mix = new Map<string, number>();
    for (const r of batch) mix.set(`${r.exam} / ${r.subject}`, (mix.get(`${r.exam} / ${r.subject}`) ?? 0) + 1);
    console.log(`qualifying ${rows.length}, with a figure (skipped) ${withFigure.length}, usable ${usable.length}, batch ${batch.length}`);
    console.log(`min students in batch: ${batch.at(-1)?.students ?? 0}`);
    for (const [k, n] of [...mix].sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(3)}  ${k}`);
    console.log(`wrote ${batchDir}/${NAME}.manifest.json and ${SLICES} slices in ${outDir}`);
  } finally {
    await db.end();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
