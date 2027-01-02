"""Turn the redrawn textbook pictures into batches for attach.ts.

  python scripts/figures-fix/build_books_manifest.py [batch size]

Reads drawn/books/data/: uses.json (which question shows which picture),
pictures.json (every distinct picture and what was decided for it),
verdicts-*.json (what each drawing is, from the drawing pass) and
overrides.json (what the check by eye changed). Writes manifest/books-<n>.json.
A question's stem picture and solution picture always land in the same batch.
A picture marked "late" in overrides.json was settled after the first batches went
live, so its questions come last and the earlier batches keep their numbers.
"""
import glob
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "drawn", "books", "data")
SIZE = int(sys.argv[1]) if len(sys.argv) > 1 else 190


def load(name):
    with open(os.path.join(DATA, name), encoding="utf8") as f:
        return json.load(f)


verdicts = {}
for p in sorted(glob.glob(os.path.join(DATA, "verdicts-*.json"))):
    with open(p, encoding="utf8") as f:
        for v in json.load(f):
            assert v["i"] not in verdicts, f"{v['i']} decided twice"
            verdicts[v["i"]] = v
overrides = load("overrides.json")
for k, o in overrides["pictures"].items():
    verdicts[int(k)].update(o)

by_name, missing = {}, []
for p in load("pictures.json"):
    if p["act"] != "draw":
        continue
    v = verdicts.get(p["i"])
    if v is None:
        missing.append(p["i"])
        continue
    if v["action"] != "draw":
        continue
    png = f"drawn/books/b{p['i']}.png"
    assert os.path.exists(os.path.join(HERE, png)), png
    for name in p["names"]:
        by_name[name] = p["i"]
if missing:
    sys.exit(f"no verdict for {len(missing)}: {missing[:20]}")

rows = {}
for u in load("uses.json"):
    i = by_name.get(u["name"])
    if i is None:
        continue
    r = rows.setdefault(u["id"], {"id": u["id"]})
    if u["slot"] == "q":
        r.update(figure=f"b{i}", clearFigure=True)
    elif u["slot"] == "s":
        r["solutionFigure"] = f"b{i}"
    else:
        sys.exit(f"unexpected slot {u}")
for qid, extra in overrides["rows"].items():
    assert qid in rows, qid
    rows[qid].update(extra)

for old in glob.glob(os.path.join(HERE, "manifest", "books-*.json")):
    os.remove(old)
late = {f"b{k}" for k, o in overrides["pictures"].items() if o.get("late")}
early = [r for r in rows.values() if not late & {r.get("figure"), r.get("solutionFigure")}]
last = [r for r in rows.values() if late & {r.get("figure"), r.get("solutionFigure")}]
parts = [early[at : at + SIZE] for at in range(0, len(early), SIZE)] + ([last] if last else [])
for n, part in enumerate(parts, 1):
    keys = sorted({k for r in part for k in (r.get("figure"), r.get("solutionFigure")) if k}, key=lambda k: int(k[1:]))
    figures = {}
    for k in keys:
        v = verdicts[int(k[1:])]
        figures[k] = {"file": f"drawn/books/{k}.png", "kind": v["kind"], "drawnWith": "Claude Sonnet, SVG",
                      **({"complicated": True} if v.get("complicated") else {}),
                      **({"differs": v["differs"]} if v.get("differs") else {})}
    with open(os.path.join(HERE, "manifest", f"books-{n}.json"), "w", encoding="utf8", newline="\n") as f:
        json.dump({"batch": f"books-{n}", "figures": figures, "rows": part}, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"books-{n}: {len(part)} questions, {len(figures)} pictures")
