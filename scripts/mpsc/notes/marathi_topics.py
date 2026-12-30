"""The shared Marathi topic list for all nine MPSC exams, and the one-time merge into it (2026-12-30).

The nine exams' Marathi papers were read in by separate runs, so one idea carried many topic names
(452 names over 15 chapters). They now share the list in marathi-topics.json: `topics` is the list
per chapter in teaching order, `rows` is paper file -> question number -> topic, and `was` is each
question's old topic (the undo list). Chapters, text and answers do not change.

  python scripts/mpsc/notes/marathi_topics.py files        # dry run: what would change in the paper files
  python scripts/mpsc/notes/marathi_topics.py files --apply
  python scripts/mpsc/notes/marathi_topics.py sql > f.sql  # the bank's half, one guarded transaction (run with psql)
  python scripts/mpsc/notes/marathi_topics.py undo > f.sql # puts every old topic back in the bank

The files are edited in place (they are hand formatted), then re-read and compared.
A new paper must use these names: tests/mpsc-marathi-topics.test.ts.
"""
import glob, io, json, os, re, sys

sys.stdout.reconfigure(encoding="utf-8", newline="\n")
HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPTS = os.path.normpath(os.path.join(HERE, "..", ".."))
DOC = json.load(io.open(os.path.join(HERE, "marathi-topics.json"), encoding="utf-8"))
FIELD = re.compile(r'"subtopic"\s*:\s*("(?:[^"\\]|\\.)*")')
ITEM = re.compile(r'"n"\s*:\s*"?(\d+)"?\s*[,}]')


def items(doc):
    return doc if isinstance(doc, list) else doc["questions"]


def edit(path, want):
    """The file's text with each wanted question's topic replaced, and how many changed."""
    text = io.open(path, encoding="utf-8", newline="").read()
    doc = json.loads(text)
    todo = {}
    for q in items(doc):
        n = int(q["n"])
        if q.get("subject") == "Marathi" and n in want and q["subtopic"] != want[n]:
            todo[n] = q["subtopic"]
            q["subtopic"] = want[n]
    if not todo:
        return None, 0
    marks = [(m.start(), int(m.group(1))) for m in ITEM.finditer(text)]
    out, last = [], 0
    for i, (at, n) in enumerate(marks):
        if n not in todo:
            continue
        end = marks[i + 1][0] if i + 1 < len(marks) else len(text)
        m = FIELD.search(text, at, end)
        if not m or json.loads(m.group(1)) != todo[n]:
            sys.exit(f"cannot place question {n} in {path}")
        out += [text[last:m.start(1)], json.dumps(want[n], ensure_ascii=False)]
        last = m.end(1)
    text = "".join(out) + text[last:]
    if json.loads(text) != doc:
        sys.exit(f"the edit of {path} is not exactly the expected change")
    return text, len(todo)


def files(apply):
    total = 0
    for paper, rows in DOC["rows"].items():
        want = {int(n): t for n, t in rows.items()}
        lane, pid = paper.split("/")
        paths = sorted(glob.glob(os.path.join(SCRIPTS, lane, "data", pid + ".t[0-9][0-9].json")))
        merged = os.path.join(SCRIPTS, lane, "data", pid + ".merged.json")
        have = {int(q["n"]) for q in items(json.load(io.open(merged, encoding="utf-8"))) if q.get("subject") == "Marathi"}
        if have != set(want):
            sys.exit(f"{paper}: the file and the list name different questions: {sorted(have ^ set(want))[:10]}")
        for p in paths + [merged]:
            text, n = edit(p, want)
            total += n
            if text and apply:
                io.open(p, "w", encoding="utf-8", newline="").write(text)
    print(f"{total} topic fields {'written' if apply else 'would change'} in {len(DOC['rows'])} papers")


q = lambda s: "'" + s.replace("'", "''") + "'"
SCOPE = ("select c.id cid, c.name cname, e.name ename from public.chapters c join public.subjects s on s.id = c.subject_id "
         "join public.exams e on e.id = s.exam_id where e.name like 'MPSC%' and s.name = 'Marathi'")


def sql(undo):
    names = [(c, i + 1, t) for c, ts in DOC["topics"].items() for i, t in enumerate(ts)]
    new = {i: t for i, t in DOC["now"].items()}
    dest = DOC["was"] if undo else new
    print("begin;\nset local lock_timeout = '3s';\nset local statement_timeout = '120s';")
    print("create temp table dest(id uuid primary key, topic text not null) on commit drop;")
    rows = [f"({q(i)},{q(t)})" for i, t in dest.items()]
    for a in range(0, len(rows), 500):
        print("insert into dest values\n" + ",\n".join(rows[a:a + 500]) + ";")
    print(f"create temp table scope on commit drop as {SCOPE};")
    print("create temp table before on commit drop as select q.id, q.chapter_id, q.content_hash from public.questions q join scope on scope.cid = q.chapter_id;")
    print("do $$ begin if (select count(*) from before) <> (select count(*) from dest) or exists (select 1 from before b left join dest d using (id) where d.id is null) "
          "then raise exception 'the bank and the list name different questions'; end if; end $$;")
    if not undo:
        print("create temp table names(cname text, ord int, topic text) on commit drop;")
        print("insert into names values\n" + ",\n".join(f"({q(c)},{o},{q(t)})" for c, o, t in names) + ";")
        print("insert into public.subtopics(chapter_id, name, order_index) select s.cid, n.topic, n.ord from scope s join names n on n.cname = s.cname on conflict (chapter_id, name) do nothing;")
        print("update public.subtopics st set order_index = n.ord from scope s join names n on n.cname = s.cname where st.chapter_id = s.cid and st.name = n.topic and st.order_index is distinct from n.ord;")
    else:
        print("insert into public.subtopics(chapter_id, name) select distinct q.chapter_id, d.topic from dest d join public.questions q using (id) on conflict (chapter_id, name) do nothing;")
    print("update public.questions q set subtopic_id = st.id from dest d, public.subtopics st where q.id = d.id and st.chapter_id = q.chapter_id and st.name = d.topic and q.subtopic_id is distinct from st.id;")
    print("do $$ begin if exists (select 1 from public.questions q join dest d using (id) left join public.subtopics st on st.id = q.subtopic_id where st.name is distinct from d.topic) then raise exception 'a question did not reach its topic'; end if; end $$;")
    keep = "not exists (select 1 from names n where n.cname = s.cname and n.topic = st.name)" if not undo else "true"
    print("create temp table old on commit drop as select st.id from public.subtopics st join scope s on s.cid = st.chapter_id where "
          f"{keep} and not exists (select 1 from public.questions q where q.subtopic_id = st.id);")
    # v_slips cascades on a topic delete, so a topic V has a note about is never dropped.
    print("do $$ begin if exists (select 1 from public.v_slips v join old o on o.id = v.subtopic_id) then raise exception 'v_slips points at an old topic'; end if; end $$;")
    print("delete from public.subtopics st using old o where st.id = o.id;")
    print("do $$ begin if exists (select 1 from before b left join public.questions q on q.id = b.id where q.id is null or q.subtopic_id is null or q.chapter_id <> b.chapter_id or q.content_hash is distinct from b.content_hash) then raise exception 'a question changed in more than its topic'; end if; end $$;")
    print("select s.ename, count(distinct st.id) topics, count(q.id) questions from scope s join public.subtopics st on st.chapter_id = s.cid left join public.questions q on q.subtopic_id = st.id group by 1 order by 1;")
    print("commit;")


cmd = sys.argv[1] if len(sys.argv) > 1 else ""
if cmd == "files":
    files("--apply" in sys.argv)
elif cmd in ("sql", "undo"):
    sql(cmd == "undo")
else:
    sys.exit(__doc__)
