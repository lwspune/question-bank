"""Register one drafted Maharashtra HSC Class 12 /notes chapter (Biology, Geography): index.ts, the
NOTES_CHAPTERS entry, the subject's routes when new, and its Balbharati book position.

Usage (repo root): python scripts/notes-pipeline/hsc/register.py <biology|geography> <slug>

Wraps scripts/notes-pipeline/cds-gk/reg-from-data.py + register.py (2026-12-14, HSC Biology board
notes; the CBSE twin is scripts/notes-pipeline/cbse/register.py), so the page list is read from the
drafted chapter.ts and cannot drift. Idempotent.
"""
import datetime, io, json, os, re, subprocess, sys

SUBJECTS = {
    # route suffix: (DB subject name, display, CONST stem, page-prefix stem)
    "biology": ("Biology", "HSC Biology", "HSC_BI", "hscb"),
    "geography": ("Geography", "HSC Geography", "HSC_GE", "hscg"),
}

# Balbharati Std XII Biology chapter numbers: slug -> (code, chapter no, book chapter title).
CHAPTERS = {
    "biology": {
        "reproduction-in-lower-and-higher-plants": ("rp", 1, "Reproduction in Lower and Higher Plants"),
        "reproduction-in-lower-and-higher-animals": ("ra", 2, "Reproduction in Lower and Higher Animals"),
        "inheritance-and-variation": ("iv", 3, "Inheritance and Variation"),
        "molecular-basis-of-inheritance": ("mb", 4, "Molecular Basis of Inheritance"),
        "origin-and-evolution-of-life": ("oe", 5, "Origin and Evolution of Life"),
        "plant-water-relation": ("pw", 6, "Plant Water Relation"),
        "plant-growth-and-mineral-nutrition": ("pg", 7, "Plant Growth and Mineral Nutrition"),
        "respiration-and-circulation": ("rc", 8, "Respiration and Circulation"),
        "control-and-coordination": ("cc", 9, "Control and Coordination"),
        "human-health-and-diseases": ("hh", 10, "Human Health and Diseases"),
        "enhancement-of-food-production": ("ef", 11, "Enhancement of Food Production"),
        "biotechnology": ("bt", 12, "Biotechnology"),
        "organisms-and-populations": ("op", 13, "Organisms and Populations"),
        "ecosystems-and-energy-flow": ("ee", 14, "Ecosystems and Energy Flow"),
        "biodiversity-conservation-and-environmental-issues": ("bc", 15, "Biodiversity, Conservation and Environmental Issues"),
    },
    # Balbharati Std XII Geography (2026-12-19): the book's own order, Nature and Scope last.
    "geography": {
        "population-part-1": ("p1", 1, "Population: Part 1"),
        "population-part-2": ("p2", 2, "Population: Part 2"),
        "human-settlements-and-land-use": ("hs", 3, "Human Settlements and Land Use"),
        "primary-economic-activities": ("pe", 4, "Primary Economic Activities"),
        "secondary-economic-activities": ("se", 5, "Secondary Economic Activities"),
        "tertiary-economic-activities": ("te", 6, "Tertiary Economic Activities"),
        "region-and-regional-development": ("rr", 7, "Region and Regional Development"),
        "geography-nature-and-scope": ("ns", 8, "Geography: Nature and Scope"),
    },
}

subj, slug = sys.argv[1], sys.argv[2]
db_subject, display, const_stem, pstem = SUBJECTS[subj]
code, no, book = CHAPTERS[subj][slug]
route = f"mh-hsc-12-{subj}"
prefix, cprefix, const = f"{pstem}-{code}", f"{pstem}{code}", f"{const_stem}_{code.upper()}"

chapter_ts = io.open(os.path.join("src", "app", "notes", route, slug, "_data", "chapter.ts"), encoding="utf-8").read()
m = re.search(r'chapterName:\s*"([^"]+)"', chapter_ts)
chip = f"{m.group(1)} notes"

out = subprocess.run(
    [sys.executable, "scripts/notes-pipeline/cds-gk/reg-from-data.py", route, slug, db_subject, const, prefix,
     cprefix, chip, "--exam=Maharashtra HSC Class 12"], capture_output=True, text=True, encoding="utf-8")
if out.returncode:
    sys.exit(out.stderr or out.stdout)
spec = json.loads(out.stdout)
spec["display"] = display
spec["blurb"] = (f"{len(spec['pages'])} pages, one per textbook section (the DB subtopics kept as they are, in book order).\n"
                 "Order matches `subtopicOrder`.")
spec_path = os.path.join("generated-papers", f"_reg-{prefix}.json")
io.open(spec_path, "w", encoding="utf-8", newline="\n").write(json.dumps(spec, ensure_ascii=False, indent=1))
r = subprocess.run([sys.executable, "scripts/notes-pipeline/cds-gk/register.py", spec_path], capture_output=True, text=True, encoding="utf-8")
if r.returncode:
    sys.exit(r.stderr or r.stdout)
print(r.stdout.strip())

# Book position: one block per HSC subject route, added after the mh-hsc-12-chemistry block.
p = os.path.join("src", "lib", "notes", "bookOrder.ts")
s = io.open(p, encoding="utf-8").read()
key = json.dumps(slug) if "-" in slug else slug
line = f'    {key}: {{ cls: 12, chapterNo: {no}, book: "XII {no} {book}" }},\n'
block_head = f'  "{route}": {{\n'
if block_head not in s:
    anchor = '  // CBSE Class 12 Physics (board notes, 2026-11-25)'
    if anchor not in s:
        sys.exit(f"anchor not found in {p}: {anchor}")
    s = s.replace(anchor, (f"  // Maharashtra HSC Class 12 {db_subject} (board notes, {datetime.date.today()}): the Balbharati Std XII book.\n"
                           f"  // Add each chapter as it ships.\n" + block_head + "  },\n" + anchor), 1)
start = s.index(block_head) + len(block_head)
# The block's OWN closing line; the body may still be empty, so never search for "\n  },".
end = s.index("  },\n", start)
body = s[start:end]
if f'book: "XII {no} ' not in body:
    entries = [l for l in body.splitlines(keepends=True) if l.strip()] + [line]
    entries.sort(key=lambda l: int(re.search(r"chapterNo: (\d+)", l).group(1)))
    s = s[:start] + "".join(entries) + s[end:]
    io.open(p, "w", encoding="utf-8", newline="").write(s)
    print("book position", route, slug, no)
