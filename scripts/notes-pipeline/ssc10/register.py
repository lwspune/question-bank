"""Register one drafted Maharashtra SSC Class 10 /notes chapter: index.ts, the NOTES_CHAPTERS entry,
the subject's routes when new, and its Balbharati book position.

Usage (repo root): python scripts/notes-pipeline/ssc10/register.py <subject> <slug>
  subject = science-1 | science-2 | algebra | geometry | history | political-science | geography

Wraps scripts/notes-pipeline/cds-gk/reg-from-data.py + register.py (2026-12-16, MH SSC 10 board
notes; twins: scripts/notes-pipeline/hsc/register.py, scripts/notes-pipeline/cbse/register.py), so the
page list is read from the drafted chapter.ts and cannot drift. Idempotent.
"""
import io, json, os, re, subprocess, sys

EXAM = "Maharashtra State Board Class 10"

SUBJECTS = {
    # route suffix: (DB subject name, display, CONST stem, page-prefix stem, book)
    "science-1": ("Science and Technology I", "SSC Science Part 1", "SSC_S1", "ss1", "Science and Technology Part 1"),
    "science-2": ("Science and Technology II", "SSC Science Part 2", "SSC_S2", "ss2", "Science and Technology Part 2"),
    "algebra": ("Algebra", "SSC Algebra", "SSC_AL", "ssa", "Mathematics Part 1"),
    "geometry": ("Geometry", "SSC Geometry", "SSC_GE", "ssg", "Mathematics Part 2"),
    "history": ("History", "SSC History", "SSC_HI", "ssh", "History and Political Science"),
    "political-science": ("Political Science", "SSC Political Science", "SSC_PS", "ssp", "History and Political Science"),
    "geography": ("Geography", "SSC Geography", "SSC_GY", "ssy", "Geography"),
}

# Balbharati Std X chapter numbers: slug -> (code, chapter no, book chapter title).
CHAPTERS = {
    "science-1": {
        "gravitation": ("gr", 1, "Gravitation"),
        "periodic-classification-of-elements": ("pc", 2, "Periodic Classification of Elements"),
        "chemical-reactions-and-equations": ("cr", 3, "Chemical Reactions and Equations"),
        "effects-of-electric-current": ("ee", 4, "Effects of Electric Current"),
        "heat": ("ht", 5, "Heat"),
        "refraction-of-light": ("rl", 6, "Refraction of Light"),
        "lenses": ("ln", 7, "Lenses"),
        "metallurgy": ("mt", 8, "Metallurgy"),
        "carbon-compounds": ("cc", 9, "Carbon Compounds"),
        "space-missions": ("sm", 10, "Space Missions"),
    },
    "science-2": {
        "heredity-and-evolution": ("he", 1, "Heredity and Evolution"),
        "life-processes-in-living-organisms-part-1": ("l1", 2, "Life Processes in Living Organisms Part 1"),
        "life-processes-in-living-organisms-part-2": ("l2", 3, "Life Processes in Living Organisms Part 2"),
        "environmental-management": ("em", 4, "Environmental Management"),
        "towards-green-energy": ("ge", 5, "Towards Green Energy"),
        "animal-classification": ("ac", 6, "Animal Classification"),
        "introduction-to-microbiology": ("mi", 7, "Introduction to Microbiology"),
        "cell-biology-and-biotechnology": ("cb", 8, "Cell Biology and Biotechnology"),
        "social-health": ("sh", 9, "Social Health"),
        "disaster-management": ("dm", 10, "Disaster Management"),
    },
    "algebra": {
        "linear-equations-in-two-variables": ("le", 1, "Linear Equations in Two Variables"),
        "quadratic-equations": ("qe", 2, "Quadratic Equations"),
        "arithmetic-progression": ("ap", 3, "Arithmetic Progression"),
        "financial-planning": ("fp", 4, "Financial Planning"),
        "probability": ("pr", 5, "Probability"),
        "statistics": ("st", 6, "Statistics"),
    },
    "geometry": {
        "similarity": ("si", 1, "Similarity"),
        "pythagoras-theorem": ("py", 2, "Pythagoras Theorem"),
        "circle": ("ci", 3, "Circle"),
        "geometric-constructions": ("gc", 4, "Geometric Constructions"),
        "co-ordinate-geometry": ("cg", 5, "Co-ordinate Geometry"),
        "trigonometry": ("tr", 6, "Trigonometry"),
        "mensuration": ("me", 7, "Mensuration"),
    },
    "history": {
        "historiography-development-in-the-west": ("hw", 1, "Historiography: Development in the West"),
        "historiography-indian-tradition": ("hi", 2, "Historiography: Indian Tradition"),
        "applied-history": ("ah", 3, "Applied History"),
        "history-of-indian-arts": ("ia", 4, "History of Indian Arts"),
        "mass-media-and-history": ("mm", 5, "Mass Media and History"),
        "entertainment-and-history": ("en", 6, "Entertainment and History"),
        "sports-and-history": ("sp", 7, "Sports and History"),
        "tourism-and-history": ("to", 8, "Tourism and History"),
        "heritage-management": ("hm", 9, "Heritage Management"),
    },
    "political-science": {
        "working-of-the-constitution": ("wc", 1, "Working of the Constitution"),
        "the-electoral-process": ("ep", 2, "The Electoral Process"),
        "political-parties": ("pp", 3, "Political Parties"),
        "social-and-political-movements": ("sm", 4, "Social and Political Movements"),
        "challenges-faced-by-indian-democracy": ("cd", 5, "Challenges faced by Indian Democracy"),
    },
    "geography": {
        "field-visit": ("fv", 1, "Field Visit"),
        "location-and-extent": ("le", 2, "Location and Extent"),
        "physiography-and-drainage": ("pd", 3, "Physiography and Drainage"),
        "climate": ("cl", 4, "Climate"),
        "natural-vegetation-and-wildlife": ("nv", 5, "Natural Vegetation and Wildlife"),
        "population": ("po", 6, "Population"),
        "human-settlements": ("hs", 7, "Human Settlements"),
        "economy-and-occupations": ("eo", 8, "Economy and Occupations"),
        "tourism-transport-and-communication": ("tt", 9, "Tourism, Transport and Communication"),
    },
}

subj, slug = sys.argv[1], sys.argv[2]
db_subject, display, const_stem, pstem, book_name = SUBJECTS[subj]
code, no, book = CHAPTERS[subj][slug]
route = f"mh-ssc-10-{subj}"
prefix, cprefix, const = f"{pstem}-{code}", f"{pstem}{code}", f"{const_stem}_{code.upper()}"

chapter_ts = io.open(os.path.join("src", "app", "notes", route, slug, "_data", "chapter.ts"), encoding="utf-8").read()
m = re.search(r'chapterName:\s*"([^"]+)"', chapter_ts)
chip = f"{m.group(1)} notes"
# The index this script writes imports `<const>_CHAPTER`; a draft that names it otherwise (Geography's agents
# wrote SSC_GE_*, Geometry's stem, 2026-12-17) registers cleanly and then breaks every notes generator.
if not re.search(rf"export const {const}_CHAPTER\b", chapter_ts):
    sys.exit(f"{route}/{slug}/_data/chapter.ts must export {const}_CHAPTER (rename the draft's constants)")

# Child scripts print JSON: force UTF-8 so a Windows console code page cannot garble it.
UTF8_ENV = {**os.environ, "PYTHONIOENCODING": "utf-8"}
out = subprocess.run(
    [sys.executable, "scripts/notes-pipeline/cds-gk/reg-from-data.py", route, slug, db_subject, const, prefix,
     cprefix, chip, f"--exam={EXAM}"], capture_output=True, text=True, encoding="utf-8", env=UTF8_ENV)
if out.returncode:
    sys.exit(out.stderr or out.stdout)
spec = json.loads(out.stdout)
spec["display"] = display
spec["blurb"] = (f"{len(spec['pages'])} pages, one per textbook section, in book order.\n"
                 "Order matches `subtopicOrder`.")
spec_path = os.path.join("generated-papers", f"_reg-{prefix}.json")
io.open(spec_path, "w", encoding="utf-8", newline="\n").write(json.dumps(spec, ensure_ascii=False, indent=1))
r = subprocess.run([sys.executable, "scripts/notes-pipeline/cds-gk/register.py", spec_path], capture_output=True,
                   text=True, encoding="utf-8", env=UTF8_ENV)
if r.returncode:
    sys.exit(r.stderr or r.stdout)
print(r.stdout.strip())

# Book position: one block per SSC subject route, added before the CBSE Class 12 Physics block.
p = os.path.join("src", "lib", "notes", "bookOrder.ts")
s = io.open(p, encoding="utf-8").read()
key = json.dumps(slug) if "-" in slug else slug
line = f'    {key}: {{ cls: 10, chapterNo: {no}, book: "X {book_name} {no} {book}" }},\n'
block_head = f'  "{route}": {{\n'
if block_head not in s:
    anchor = '  // CBSE Class 12 Physics (board notes, 2026-11-25)'
    if anchor not in s:
        sys.exit(f"anchor not found in {p}: {anchor}")
    s = s.replace(anchor, (f"  // Maharashtra SSC Class 10 {db_subject} (board notes, 2026-12-16): the Balbharati Std X\n"
                           f"  // {book_name} book. Add each chapter as it ships.\n" + block_head + "  },\n" + anchor), 1)
start = s.index(block_head) + len(block_head)
# The block's OWN closing line; the body may still be empty, so never search for "\n  },".
end = s.index("  },\n", start)
body = s[start:end]
if f' {no} {book}" ' not in body and f' {no} {book}" }}' not in body:
    entries = [l for l in body.splitlines(keepends=True) if l.strip()] + [line]
    entries.sort(key=lambda l: int(re.search(r"chapterNo: (\d+)", l).group(1)))
    s = s[:start] + "".join(entries) + s[end:]
    io.open(p, "w", encoding="utf-8", newline="").write(s)
    print("book position", route, slug, no)
