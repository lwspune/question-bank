"""Expand every pyqExampleId in a chapter's pages to the dump's full uuid, by its first 8 characters.

Usage (repo root): python scripts/mpsc/notes/fix-ids.py <code> <route>/<slug>
Refuses an id8 that is not a row of the chapter's dump (generated-papers/_cdsk_mpsc<code>.json).
"""
import glob, io, json, os, re, sys

code, rel = sys.argv[1], sys.argv[2]
dump = json.load(io.open(os.path.join("generated-papers", f"_cdsk_mpsc{code}.json"), encoding="utf-8"))
full = {q["id"][:8]: q["id"] for q in dump["questions"]}
bad = []
files = glob.glob(os.path.join("src", "app", "notes", rel, "_data", "*.ts"))
if not files:
    sys.exit(f"no page files under src/app/notes/{rel}/_data: pass <route>/<chapter slug>, not the subject route")
for f in files:
    s = io.open(f, encoding="utf-8").read()
    def sub(m):
        k = m.group(2)[:8]
        if k not in full:
            bad.append(f"{os.path.basename(f)}: {m.group(2)}")
            return m.group(0)
        return f'{m.group(1)}"{full[k]}"'
    t = re.sub(r'(pyqExampleId:\s*)"([0-9a-f]{8}[0-9a-f-]*)"', sub, s)
    if t != s:
        io.open(f, "w", encoding="utf-8", newline="").write(t)
if bad:
    sys.exit("UNKNOWN ids:\n  " + "\n  ".join(bad))
print("ids expanded")
