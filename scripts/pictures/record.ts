/**
 * The picture record (question_pictures, migration 0411): fill in who made each
 * picture from the repo's own batch files, link versions replaced before the
 * record existed, and report where things stand.
 *
 *   npm run pictures:record                # report + what --apply would write
 *   npm run pictures:record -- --apply     # write it
 *
 * Only an "unknown" origin, or a "copied" no person checked that a batch file says
 * we drew, is ever filled, so a person's ruling stands. New
 * pictures are added by the database itself; run this after a redraw batch.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { Client } from "pg";
import { classifyPicture, readFixManifest, readSolutionBatch, type BatchRecords, type PictureUse, type Verdict } from "./classify";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
const SCRIPTS = join(__dirname, "..");
const json = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const names = (dir: string, end: string) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(end)) : []);
const bucketPath = (u: string) => u.replace(/^https?:\/\/[^/]+\/storage\/v1\/object\/public\/question-images\//, "");

// A lane's blanket "copied" gives way to a batch file that says we drew it; a person's ruling never does.
const FILL = "(p.origin = 'unknown' or (p.origin = 'copied' and x.origin = 'ours' and p.checked_by is null))";

const USES = `
  select private.picture_path(u.v) path, u.slot, null::text "label", q.id, e.name exam, q.question_kind kind, q.source_file source
  from questions q join exams e on e.id = q.exam_id
  cross join lateral (values (q.image_url, 'question'), (q.solution_image_url, 'solution')) u(v, slot) where u.v is not null
  union all
  select private.picture_path(o.image_url), 'option', o.label::text, q.id, e.name, q.question_kind, q.source_file
  from options o join questions q on q.id = o.question_id join exams e on e.id = q.exam_id where o.image_url is not null`;

async function main() {
  const apply = process.argv.includes("--apply");
  const records: BatchRecords = { question: new Map(), solution: new Map() };
  const fixDir = join(SCRIPTS, "figures-fix"), solDir = join(SCRIPTS, "solution-figures", "data");
  for (const f of names(join(fixDir, "manifest"), ".json")) readFixManifest(f, json(join(fixDir, "manifest", f)), records.question, records.solution);
  for (const f of names(solDir, ".json")) readSolutionBatch(f, json(join(solDir, f)), records.solution);

  const db = new Client({ connectionString: process.env.SUPABASE_DB_URL });
  await db.connect();
  try {
    const uses = (await db.query<PictureUse & { path: string; id: string }>(USES)).rows;
    const verdicts = new Map<string, Verdict>();
    const pathsOf = new Map<string, string>();
    for (const u of uses) {
      if (u.slot === "question") pathsOf.set(u.id, u.path);
      const v = classifyPicture({ ...u, questionId: u.id }, records);
      if (v && !verdicts.has(u.path)) verdicts.set(u.path, v);
    }

    // Versions replaced before the record: the before-state files, and the NCERT re-crop log.
    const links = new Map<string, string>(); // new -> old
    const backups = join(fixDir, "backup");
    for (const f of names(backups, ".before.json")) for (const r of json(join(backups, f)) as { id: string; image_url: string | null }[]) {
      const now = pathsOf.get(r.id), old = r.image_url && bucketPath(r.image_url);
      if (now && old && now !== old) links.set(now, old);
    }
    for (const f of names(backups, ".txt")) for (const m of readFileSync(join(backups, f), "utf8").matchAll(/kept old (\S+) -> new (\S+)/g)) links.set(m[2], m[1]);
    const stored = new Set((await db.query<{ name: string }>("select name from storage.objects where bucket_id = 'question-images' and name = any($1)", [[...links.values()]])).rows.map((r) => r.name));
    for (const [n, o] of links) if (!stored.has(o)) links.delete(n); // an earlier run deleted the file: nothing to link to

    console.log(`${uses.length} uses; batch files and lanes name the maker of ${verdicts.size} pictures; ${links.size} earlier versions to link.`);
    const v = [...verdicts];
    const { rows: [fill] } = await db.query(`select count(*) filter (where p.origin = 'unknown') u, count(*) filter (where p.origin = 'copied') c from question_pictures p join unnest($1::text[], $2::text[]) x(path, origin) on p.path = x.path where ${FILL}`, [v.map((e) => e[0]), v.map((e) => e[1].origin)]);
    console.log(`to fill: ${fill.u} unknown, ${fill.c} marked copied that a batch file says we drew.`);
    if (apply) {
      await db.query("begin");
      const a = await db.query(
        `update question_pictures p set origin = x.origin, kind = coalesce(p.kind, x.kind), recipe = coalesce(case when p.origin = 'copied' then nullif(x.recipe, '') end, p.recipe, nullif(x.recipe, '')),
           complicated = p.complicated or x.complicated, drawn_with = coalesce(p.drawn_with, x.drawn_with),
           note = coalesce(p.note, x.differs)
         from unnest($1::text[], $2::text[], $3::text[], $4::text[], $5::boolean[], $6::text[], $7::text[]) x(path, origin, kind, recipe, complicated, drawn_with, differs) where p.path = x.path and ${FILL}`,
        [v.map((e) => e[0]), v.map((e) => e[1].origin), v.map((e) => e[1].kind ?? null), v.map((e) => e[1].recipe), v.map((e) => !!e[1].complicated), v.map((e) => e[1].drawnWith ?? null), v.map((e) => (e[1].differs ? `Differs from the print: ${e[1].differs}`.slice(0, 500) : null))],
      );
      const n = [...links.keys()], o = [...links.values()];
      await db.query("insert into question_pictures (path, origin, source) select distinct on (x.o) x.o, 'copied', p.source from unnest($1::text[], $2::text[]) x(n, o) join question_pictures p on p.path = x.n on conflict (path) do nothing", [n, o]);
      const l = await db.query("update question_pictures p set replaces = x.o from unnest($1::text[], $2::text[]) x(n, o) where p.path = x.n and p.replaces is null", [n, o]);
      await db.query("commit");
      console.log(`written: ${a.rowCount} makers, ${l.rowCount} links.`);
    }

    const { rows } = await db.query(
      `with u as (${USES}), d as (select distinct path, exam from u)
       select coalesce(d.exam, '(replaced, kept)') exam, count(*)::int pictures, count(*) filter (where p.origin = 'ours')::int ours, count(*) filter (where p.origin = 'cleaned')::int cleaned,
         count(*) filter (where p.origin = 'copied')::int copied, count(*) filter (where p.origin = 'unknown')::int unknown, count(*) filter (where p.complicated)::int complicated
       from question_pictures p left join d on d.path = p.path group by rollup (1) order by 2 desc`,
    );
    console.table(rows.map((r) => ({ ...r, exam: r.exam ?? "ALL" })));
  } finally {
    await db.end();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
