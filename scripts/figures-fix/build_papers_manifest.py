"""Turn batch 3's redrawn pictures into batches for attach.ts.

  python scripts/figures-fix/build_papers_manifest.py [batch size]

The papers twin of build_books_manifest.py. Reads drawn/papers/data/: uses-*.json
(which question shows which picture, and the questions whose picture was already
redrawn for the textbooks: "book" is its number in drawn/books), verdicts-*.json (what each drawing is), already-ours.json
(never redrawn) and overrides.json (changes to a question that the owner agreed, or a
missing solution). Writes manifest/papers-<n>.json. A question's pictures always land
in one batch.
"""
import glob
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "drawn", "papers", "data")
BOOKS = os.path.join(HERE, "drawn", "books", "data")
SIZE = int(sys.argv[1]) if len(sys.argv) > 1 else 190


def read(path):
    with open(path, encoding="utf8") as f:
        return json.load(f)


def verdicts_in(folder):
    out = {}
    for p in sorted(glob.glob(os.path.join(folder, "verdicts-*.json"))):
        for v in read(p):
            assert v["i"] not in out, f"{v['i']} decided twice"
            out[v["i"]] = v
    return out


verdicts, books = verdicts_in(DATA), verdicts_in(BOOKS)
for k, o in read(os.path.join(BOOKS, "overrides.json"))["pictures"].items():
    books[int(k)].update(o)
ours = set(read(os.path.join(DATA, "already-ours.json"))["pictures"])
overrides = read(os.path.join(DATA, "overrides.json"))

figures, rows, missing = {}, {}, set()


def figure(key, folder, v):
    png = f"drawn/{folder}/{'b%d' % v['i']}.png"
    assert os.path.exists(os.path.join(HERE, png)), png
    figures[key] = {"file": png, "kind": v["kind"], "drawnWith": "Claude Sonnet, SVG",
                    **({"complicated": True} if v.get("complicated") else {}),
                    **({"differs": v["differs"]} if v.get("differs") else {})}


def place(use, key):
    r = rows.setdefault(use["id"], {"id": use["id"]})
    slot = use["slot"]
    if slot == "q":
        r.update(figure=key, clearFigure=True)
    elif slot == "s":
        r["solutionFigure"] = key
    elif slot[0] == "o" and len(slot) == 2:
        r.setdefault("options", {})[slot[1]] = key
        r["replaceOptionFigures"] = True
    else:
        sys.exit(f"unexpected slot {use}")


for p in sorted(glob.glob(os.path.join(DATA, "uses-*.json"))):
    d = read(p)
    for u in d["uses"]:
        if u["i"] is None or u["i"] in ours:  # None: listed under "reuse"
            continue
        v = verdicts.get(u["i"])
        if v is None:
            missing.add(u["i"])
        elif v["action"] == "draw":
            figure(f"b{v['i']}", "papers", v)
            place(u, f"b{v['i']}")
    for u in d["reuse"]:
        i = u["book"]
        if books[i]["action"] == "draw":
            figure(f"b{i}", "books", books[i])
            place(u, f"b{i}")
        else:
            print(f"reuse left alone, picture {i} was kept: {u['id']}")
if missing:
    sys.exit(f"no verdict for {len(missing)}: {sorted(missing)[:20]}")
for qid, extra in overrides.items():
    assert qid in rows, qid
    rows[qid].update(extra)


def keys(r):
    return [k for k in (r.get("figure"), r.get("solutionFigure"), *r.get("options", {}).values()) if k]


for old in glob.glob(os.path.join(HERE, "manifest", "papers-*.json")):
    os.remove(old)
rows = sorted(rows.values(), key=lambda r: min(int(k[1:]) for k in keys(r)))
for n, at in enumerate(range(0, len(rows), SIZE), 1):
    part = rows[at : at + SIZE]
    used = sorted({k for r in part for k in keys(r)}, key=lambda k: int(k[1:]))
    with open(os.path.join(HERE, "manifest", f"papers-{n}.json"), "w", encoding="utf8", newline="\n") as f:
        json.dump({"batch": f"papers-{n}", "figures": {k: figures[k] for k in used}, "rows": part}, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"papers-{n}: {len(part)} questions, {len(used)} pictures")
