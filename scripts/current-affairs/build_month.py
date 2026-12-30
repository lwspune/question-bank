"""Turn a plain draft of a month into content/current-affairs/<month>.json.

    python -I -X utf8 scripts/current-affairs/build_month.py <draft.txt> [--running]

The draft (kept outside the repo; the JSON is the source of record) has blocks split by a blank line:

    MONTH 2026-10 2026-12-30          month, day it was updated
    WEEK 1 2026-10-01 2026-10-04      only while the month runs

    F id | topic | 2026-10-04 | ALL | source name | https://...   [| week]
    English title
    English body
    Marathi title       ("-" twice when the fact does not suit MPSC)
    Marathi body
    A label | Marathi label | /href   any number: papers that asked it

    Q factId | B [| week]
    English question
    option || option || option || option
    why
    Marathi question
    option || option || option || option
    Marathi why

Exams: ALL, MH (MPSC only), or a comma list. A source written `air:/slug/` is an All India Radio post.
"""
import json, os, re, sys

ALL = ["mpsc", "ssc", "rrb", "cds", "nda", "afcat", "capf", "upsc", "ras", "bpsc", "clat", "ailet", "cuet"]
AIR = "https://www.newsonair.gov.in"

def main():
    path = sys.argv[1]
    out = {"month": "", "status": "running" if "--running" in sys.argv else "complete", "updatedOn": ""}
    weeks, facts, questions, count = [], [], [], {}
    for block in re.split(r"\n\s*\n", open(path, encoding="utf8").read().strip()):
        lines = [l.strip() for l in block.split("\n") if l.strip()]
        head = lines[0]
        if head.startswith("MONTH"):
            _, out["month"], out["updatedOn"] = head.split()
            lines = lines[1:]
            for l in lines:
                _, n, a, b = l.split()
                weeks.append({"n": int(n), "from": a, "to": b})
            continue
        kind, cells = head[0], [c.strip() for c in head[2:].split("|")]
        if kind == "F":
            fid, topic, date, exams, name, url = cells[:6]
            if len(lines) < 5: sys.exit(f"fact {fid}: {len(lines)} lines")
            f = {"id": fid, "topic": topic, "title": lines[1], "body": lines[2],
                 "mr": None if lines[3] == "-" else {"title": lines[3], "body": lines[4]},
                 "date": date, "exams": ALL if exams == "ALL" else ["mpsc"] if exams == "MH" else [e.strip() for e in exams.split(",")],
                 "source": {"name": name, "url": AIR + url[4:] if url.startswith("air:") else url}}
            if len(cells) > 6: f["week"] = int(cells[6])
            asked = [[c.strip() for c in l[2:].split("|")] for l in lines[5:]]
            if asked: f["asked"] = [{"label": a, "mr": m, "href": h} for a, m, h in asked]
            facts.append(f)
        elif kind == "Q":
            fid = cells[0]
            if len(lines) not in (4, 7): sys.exit(f"question on {fid}: {len(lines)} lines")
            count[fid] = count.get(fid, 0) + 1
            q = {"id": fid if count[fid] == 1 else f"{fid}-{count[fid]}", "factId": fid, "q": lines[1],
                 "options": [o.strip() for o in lines[2].split("||")], "answer": "ABCD".index(cells[1]), "why": lines[3],
                 "mr": {"q": lines[4], "options": [o.strip() for o in lines[5].split("||")], "why": lines[6]} if len(lines) == 7 else None}
            if len(cells) > 2: q["week"] = int(cells[2])
            questions.append(q)
        else:
            sys.exit("what is this block? " + head)
    if weeks: out["weeks"] = weeks
    out["facts"], out["questions"] = facts, questions
    dest = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "content", "current-affairs", out["month"] + ".json")
    with open(dest, "w", encoding="utf8", newline="\n") as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1); fh.write("\n")
    letters = [q["answer"] for q in questions]
    print(out["month"], len(facts), "facts", len(questions), "questions; answers A-D", [letters.count(i) for i in range(4)])

main()
