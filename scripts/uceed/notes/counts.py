"""Counts a UCEED notes chapter may quote, from its dump and its tag map (or, before the tag map
exists, from a page -> id-prefix map given on the command line as a JSON file).

  python scripts/uceed/notes/counts.py <code>            # reads tags/<code>.json
  python scripts/uceed/notes/counts.py <code> <map.json> # {"page slug": "8hex 8hex ..."}

Prints the chapter total, per-year and per-difficulty counts, then the same per page and per
concept, so every number written in a page is read from here, never estimated.
"""
import collections, io, json, os, sys

code = sys.argv[1]
dump = json.load(io.open(os.path.join("generated-papers", f"_cdsk_uceed{code}.json"), encoding="utf-8"))["questions"]
by = {q["id"][:8]: q for q in dump}


def summary(ids):
    rows = [by[i] for i in ids]
    years = collections.Counter(r["year"] for r in rows)
    diff = collections.Counter(r.get("difficulty") for r in rows)
    ys = ", ".join(f"{y}: {years[y]}" for y in sorted(years))
    ds = ", ".join(f"{d}: {diff[d]}" for d in ("EASY", "MODERATE", "HARD", "Easy", "Medium", "Hard") if diff[d])
    return f"{len(rows)} q | {ys} | {ds}"


print("CHAPTER", summary(list(by)))
if len(sys.argv) > 2:
    pages = json.load(io.open(sys.argv[2], encoding="utf-8"))
    groups = [(p, None, ids) for p, ids in pages.items()]
else:
    tag = json.load(io.open(os.path.join("scripts", "uceed", "notes", "tags", f"{code}.json"), encoding="utf-8"))
    groups = [(p, c, ids) for p, c, ids in tag["concepts"]]
seen = collections.Counter()
per_page = collections.defaultdict(list)
for p, c, ids in groups:
    lst = ids.split()
    for i in lst:
        if i not in by:
            sys.exit(f"unknown id {i}")
        seen[i] += 1
    per_page[p] += lst
    if c:
        print(f"  {c:40} {summary(lst)}")
for p, lst in per_page.items():
    print(f"PAGE {p:36} {summary(lst)}")
dups = [i for i, n in seen.items() if n > 1]
missing = [i for i in by if i not in seen]
print("tagged", sum(seen.values()), "of", len(by), "| duplicates", dups or "none", "| untagged", missing or "none")
