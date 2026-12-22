"""Ship one drafted SSC CGL /notes chapter: apply its re-cut, register it, tag every row.

Usage (repo root): python scripts/ssc-cgl/ship-notes.py <abbr> [--dry] [--tier=2 | --exam=chsl|rrb|rrb-ug]

--tier=2 ships a Tier II chapter: its row in notes-manifest-t2.json, its plan in reshape-t2/, slugs
`ssc2-<abbr>-*` (concepts `ssc2<abbr>*`), tag map _tag-ssc2-<abbr>.json, exam "SSC CGL Tier II".

The chapter must be drafted per scripts/ssc-cgl/NOTES_BRIEF.md and reviewed first. Reads its row in
scripts/ssc-cgl/notes-manifest.json; each page file is the subtopic slug minus `ssc-<abbr>-`, and its
export is the one `SubtopicNote` it declares. Steps stop at the first failure:
  1. scripts/ssc-cgl/reshape.ts <plan> --apply   (bank + transcripts + catalog)
  2. scripts/notes-pipeline/cds-gk/register.py   (index.ts, route pages, subject landing, registry)
  3. scripts/notes-pipeline/jee/tag-chapter.ts   (every PUBLIC row, exactly once)
Run `npm run notes:order`, `notes:nav-index`, `chat:notes-data` and `seo:dates` once per batch after.
"""
import io, json, os, re, subprocess, sys

ROOT = os.getcwd()
abbr = sys.argv[1]
dry = "--dry" in sys.argv
t2 = "--tier=2" in sys.argv
exam = "SSC CGL Tier II" if t2 else "SSC CGL"
pre = "ssc2" if t2 else "ssc"
manifest_path = os.path.join(ROOT, "scripts", "ssc-cgl", "notes-manifest-t2.json" if t2 else "notes-manifest.json")
plan_dir = os.path.join("scripts", "ssc-cgl", "reshape-t2" if t2 else "reshape")
# Notes wave 2026-12-22: SSC CHSL and RRB NTPC's two levels ride the same tool (scripts/ssc-cgl/WAVE_BRIEF.md).
WAVE = {"chsl": ("scripts/ssc-cgl/notes-manifest-chsl.json", "scripts/ssc-cgl/reshape-chsl"),
        "rrb": ("scripts/rrb-ntpc/notes-manifest.json", "scripts/rrb-ntpc/reshape"),
        "rrb-ug": ("scripts/rrb-ntpc/notes-manifest-ug.json", "scripts/rrb-ntpc/reshape-ug")}
lane = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--exam=")), None)
if lane:
    manifest_path = os.path.join(ROOT, *WAVE[lane][0].split("/"))
    plan_dir = os.path.join(*WAVE[lane][1].split("/"))
manifest = json.load(io.open(manifest_path, encoding="utf-8"))
if lane:
    exam, pre = manifest["exam"], manifest["pre"]
row = next(c for c in manifest["chapters"] if c["abbr"] == abbr)
route, display = manifest["routes"][row["subject"]]
data = os.path.join(ROOT, "src", "app", "notes", route, row["slug"], "_data")

chapter_src = io.open(os.path.join(data, "chapter.ts"), encoding="utf-8").read()
const = re.search(r"export const (\w+)_CHAPTER\b", chapter_src).group(1)
order = re.search(r"subtopicOrder:\s*\[([^\]]*)\]", chapter_src, re.S).group(1)
slugs = re.findall(r'"([^"]+)"', order)
pages = []
for slug in slugs:
    prefix = f"{pre}-{abbr}-"
    if not slug.startswith(prefix):
        sys.exit(f"slug {slug} does not start with {prefix}")
    f = slug[len(prefix):]
    src = io.open(os.path.join(data, f + ".ts"), encoding="utf-8").read()
    exports = re.findall(r"export const (\w+): SubtopicNote\b", src)
    if len(exports) != 1:
        sys.exit(f"{f}.ts must export exactly one SubtopicNote, found {exports}")
    pages.append([slug, f, exports[0]])

spec = {
    "route": route, "exam": exam, "subject": row["subject"], "display": display, "slug": row["slug"],
    "const": const, "chip": row.get("chip", f'{row["chapter"]} notes'), "prefix": f"{pre}-{abbr}", "cprefix": f"{pre}{abbr}",
    "blurb": f"Pages cut by reading every question ({plan_dir.replace(os.sep, '/')}/{row['slug']}.ts). Order matches `subtopicOrder`.",
    "pages": pages,
}
if row.get("titleName"):  # a shorter page-title name when the DB chapter name is long or shared
    spec["titleName"] = row["titleName"]
spec_path = os.path.join(ROOT, "generated-papers", f"_{pre}_reg_{abbr}.json")
io.open(spec_path, "w", encoding="utf-8").write(json.dumps(spec, indent=1, ensure_ascii=False))
print(f"{row['chapter']}: {len(pages)} pages, const {const}")


def run(cmd):
    print("$", " ".join(cmd))
    r = subprocess.run(cmd, cwd=ROOT, shell=(os.name == "nt"))
    if r.returncode != 0:
        sys.exit(f"FAILED: {' '.join(cmd)}")


plan = os.path.join(plan_dir, row["slug"] + ".ts")
tag = os.path.join("generated-papers", f"_tag-{pre}-{abbr}.json")
run(["npx", "tsx", "scripts/ssc-cgl/reshape.ts", plan] + ([] if dry else ["--apply"]))
if dry:
    run(["npx", "tsx", "scripts/notes-pipeline/jee/tag-chapter.ts", tag, "--dry"])
    print("DRY: not registered, not tagged")
    sys.exit(0)
run(["python", "scripts/notes-pipeline/cds-gk/register.py", spec_path])
run(["npx", "tsx", "scripts/notes-pipeline/jee/tag-chapter.ts", tag])
print("SHIPPED", row["chapter"])
