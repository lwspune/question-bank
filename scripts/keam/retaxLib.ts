/**
 * Pure core of scripts/keam/retax.ts: regroup the subtopics of one KEAM chapter for its
 * notes pages, in the bank AND in the paper's source JSON (a source file left on the old name would
 * put the row back on the next rebuild). Spec: tests/keam-retax.test.ts.
 */
export type RecutChange = { id: string; from: string; to: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** "KEAM 2024 Engineering Shift 3" -> "2024-e3", "KEAM 2025 Pharmacy Shift 2" -> "2025-p2"; null for anything else. */
export function paperOfSource(sourceFile: string): string | null {
  const m = /^KEAM (\d{4}) (Engineering|Pharmacy) Shift (\d)$/.exec(sourceFile);
  return m ? `${m[1]}-${m[2] === "Pharmacy" ? "p" : "e"}${m[3]}` : null;
}

/** Set one question's subtopic inside the file's text. Everything else keeps its bytes (CRLF included). */
export function patchSubtopic(raw: string, n: number, chapter: string, subtopic: string): string {
  const starts = [...raw.matchAll(/^ {3}"n": (\d+),\r?$/gm)];
  const at = starts.findIndex((m) => Number(m[1]) === n);
  if (at < 0) throw new Error(`no entry for question ${n}`);
  const from = starts[at].index!;
  const to = starts[at + 1]?.index ?? raw.length;
  const entry = raw.slice(from, to);
  const has = /^ {3}"chapter": (".*?"),\r?$/m.exec(entry);
  if (!has || JSON.parse(has[1]) !== chapter) throw new Error(`question ${n} is filed under chapter ${has?.[1]}, not ${chapter}`);
  const line = /^( {3}"subtopic": )"(?:[^"\\]|\\.)*"/m;
  if (!line.test(entry)) throw new Error(`question ${n} has no subtopic line`);
  return raw.slice(0, from) + entry.replace(line, (_, head) => head + JSON.stringify(subtopic)) + raw.slice(to);
}

const lit = (s: string) => `'${s.replace(/'/g, "''")}'`;
const uuid = (s: string) => {
  if (!UUID.test(s)) throw new Error(`not a uuid: ${s}`);
  return lit(s);
};

/**
 * One chapter's moves as a DO block (run with psql -1 so all chapters land together or not at all).
 * A row moves only while it is still in the subtopic the plan saw; any miss raises. Emptied
 * subtopics are left in place: removing them is a separate decision.
 */
export function buildRecutSql(plan: { chapterId: string; changes: RecutChange[] }): string {
  const ch = uuid(plan.chapterId);
  const values = plan.changes.map((c) => `    (${uuid(c.id)}::uuid, ${lit(c.from)}, ${lit(c.to)})`).join(",\n");
  return `do $recut$
declare moved int;
begin
  create temp table _recut (id uuid primary key, from_name text not null, to_name text not null) on commit drop;
  insert into _recut values
${values};
  insert into public.subtopics (chapter_id, name)
    select distinct ${ch}::uuid, to_name from _recut
    on conflict (chapter_id, name) do nothing;
  update public.questions q set subtopic_id = new.id
    from _recut m
    join public.subtopics old on old.chapter_id = ${ch} and old.name = m.from_name
    join public.subtopics new on new.chapter_id = ${ch} and new.name = m.to_name
    where q.id = m.id and q.chapter_id = ${ch} and q.subtopic_id = old.id;
  get diagnostics moved = row_count;
  if moved <> ${plan.changes.length} then
    raise exception 'recut: moved % rows, expected ${plan.changes.length}', moved;
  end if;
  drop table _recut;
end $recut$;
`;
}
