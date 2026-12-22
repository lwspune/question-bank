"""Register one drafted CBSE (Class 12 or 10) /notes chapter: index.ts, the NOTES_CHAPTERS entry, the
subject's routes when new, and its NCERT book position.

Usage (repo root): python scripts/notes-pipeline/cbse/register.py <subject> <slug>
  subject = physics | chemistry | maths (Class 12) | science10 | maths10 (Class 10, 2026-12-15)
            | up-chemistry | up-physics | up-maths | up-biology | up-science10 | up-maths10
            | bihar-physics | bihar-chemistry | bihar-maths (2026-12-19)
            | mp-chemistry | mp-physics | mp-maths (2026-12-22)

Wraps scripts/notes-pipeline/cds-gk/reg-from-data.py + register.py (2026-11-25, CBSE board notes),
so the page list is read from the drafted chapter.ts and cannot drift. Idempotent.
"""
import io, json, os, re, subprocess, sys

SUBJECTS = {
    # key: (DB subject name, display, CONST stem, page-prefix stem, class, route)
    "physics": ("Physics", "CBSE Class 12 Physics", "CB_PH", "cbp", 12, "cbse-12-physics"),
    "chemistry": ("Chemistry", "CBSE Class 12 Chemistry", "CB_CH", "cbc", 12, "cbse-12-chemistry"),
    "maths": ("Mathematics", "CBSE Class 12 Maths", "CB_MA", "cbm", 12, "cbse-12-maths"),
    "biology": ("Biology", "CBSE Class 12 Biology", "CB_BI", "cbb", 12, "cbse-12-biology"),
    "science10": ("Science", "CBSE Class 10 Science", "CT_SC", "cts", 10, "cbse-10-science"),
    "maths10": ("Mathematics", "CBSE Class 10 Maths", "CT_MA", "ctm", 10, "cbse-10-maths"),
    # UP Board Class 12 (2026-12-18): UPMSP sets its papers on the NCERT books, so the same
    # chapter numbers; the seventh field is the DB exam name (default "CBSE Class <cls>").
    "up-chemistry": ("Chemistry", "UP Board Class 12 Chemistry", "UP_CH", "upc", 12, "up-board-12-chemistry",
                     "UP Board Class 12"),
    "up-physics": ("Physics", "UP Board Class 12 Physics", "UP_PH", "upp", 12, "up-board-12-physics",
                   "UP Board Class 12"),
    "up-maths": ("Mathematics", "UP Board Class 12 Maths", "UP_MA", "upm", 12, "up-board-12-maths",
                 "UP Board Class 12"),
    "up-biology": ("Biology", "UP Board Class 12 Biology", "UP_BI", "upb", 12, "up-board-12-biology",
                   "UP Board Class 12"),
    # Bihar Board Class 12 (2026-12-19): BSEB sets its papers on the NCERT books.
    "bihar-physics": ("Physics", "Bihar Board Class 12 Physics", "BH_PH", "bhp", 12, "bihar-12-physics",
                      "Bihar Board Class 12"),
    "bihar-chemistry": ("Chemistry", "Bihar Board Class 12 Chemistry", "BH_CH", "bhc", 12, "bihar-12-chemistry",
                        "Bihar Board Class 12"),
    "bihar-maths": ("Mathematics", "Bihar Board Class 12 Maths", "BH_MA", "bhm", 12, "bihar-12-maths",
                    "Bihar Board Class 12"),
    # MP Board Class 12 (2026-12-22): MPBSE sets its papers on the NCERT books.
    "mp-chemistry": ("Chemistry", "MP Board Class 12 Chemistry", "MP_CH", "mpc", 12, "mp-12-chemistry",
                     "MP Board Class 12"),
    "mp-physics": ("Physics", "MP Board Class 12 Physics", "MP_PH", "mpp", 12, "mp-12-physics",
                   "MP Board Class 12"),
    "mp-maths": ("Mathematics", "MP Board Class 12 Maths", "MP_MA", "mpm", 12, "mp-12-maths",
                 "MP Board Class 12"),
    # UP Board Class 10 (2026-12-18): the NCERT Class X books, as CBSE Class 10.
    "up-science10": ("Science", "UP Board Class 10 Science", "UT_SC", "uts", 10, "up-board-10-science",
                     "UP Board Class 10"),
    "up-maths10": ("Mathematics", "UP Board Class 10 Maths", "UT_MA", "utm", 10, "up-board-10-maths",
                   "UP Board Class 10"),
}

# NCERT Class XII (rationalised) chapter numbers: slug -> (code, chapter no, book chapter title).
CHAPTERS = {
    "physics": {
        "electric-charges-and-fields": ("ef", 1, "Electric Charges and Fields"),
        "electrostatic-potential-and-capacitance": ("ep", 2, "Electrostatic Potential and Capacitance"),
        "current-electricity": ("ce", 3, "Current Electricity"),
        "moving-charges-and-magnetism": ("mc", 4, "Moving Charges and Magnetism"),
        "magnetism-and-matter": ("mm", 5, "Magnetism and Matter"),
        "electromagnetic-induction": ("ei", 6, "Electromagnetic Induction"),
        "alternating-current": ("ac", 7, "Alternating Current"),
        "electromagnetic-waves": ("ew", 8, "Electromagnetic Waves"),
        "ray-optics-and-optical-instruments": ("ro", 9, "Ray Optics and Optical Instruments"),
        "wave-optics": ("wo", 10, "Wave Optics"),
        "dual-nature-of-radiation-and-matter": ("dn", 11, "Dual Nature of Radiation and Matter"),
        "atoms": ("at", 12, "Atoms"),
        "nuclei": ("nu", 13, "Nuclei"),
        "semiconductor-electronics": ("se", 14, "Semiconductor Electronics: Materials, Devices and Simple Circuits"),
    },
    "chemistry": {
        "solutions": ("so", 1, "Solutions"),
        "electrochemistry": ("ec", 2, "Electrochemistry"),
        "chemical-kinetics": ("ck", 3, "Chemical Kinetics"),
        "d-and-f-block-elements": ("df", 4, "The d- and f-Block Elements"),
        "coordination-compounds": ("cc", 5, "Coordination Compounds"),
        "haloalkanes-and-haloarenes": ("ha", 6, "Haloalkanes and Haloarenes"),
        "alcohols-phenols-and-ethers": ("ap", 7, "Alcohols, Phenols and Ethers"),
        "aldehydes-ketones-and-carboxylic-acids": ("ak", 8, "Aldehydes, Ketones and Carboxylic Acids"),
        "amines": ("am", 9, "Amines"),
        "biomolecules": ("bm", 10, "Biomolecules"),
    },
    "maths": {
        "relations-and-functions": ("rf", 1, "Relations and Functions"),
        "inverse-trigonometric-functions": ("it", 2, "Inverse Trigonometric Functions"),
        "matrices": ("mt", 3, "Matrices"),
        "determinants": ("dt", 4, "Determinants"),
        "continuity-and-differentiability": ("cd", 5, "Continuity and Differentiability"),
        "application-of-derivatives": ("ad", 6, "Application of Derivatives"),
        "integrals": ("in", 7, "Integrals"),
        "application-of-integrals": ("ai", 8, "Application of Integrals"),
        "differential-equations": ("de", 9, "Differential Equations"),
        "vector-algebra": ("va", 10, "Vector Algebra"),
        "three-dimensional-geometry": ("tg", 11, "Three Dimensional Geometry"),
        "linear-programming": ("lp", 12, "Linear Programming"),
        "probability": ("pr", 13, "Probability"),
    },
    "biology": {
        "sexual-reproduction-in-flowering-plants": ("sr", 1, "Sexual Reproduction in Flowering Plants"),
        "human-reproduction": ("hr", 2, "Human Reproduction"),
        "reproductive-health": ("rh", 3, "Reproductive Health"),
        "principles-of-inheritance-and-variation": ("pi", 4, "Principles of Inheritance and Variation"),
        "molecular-basis-of-inheritance": ("mb", 5, "Molecular Basis of Inheritance"),
        "evolution": ("ev", 6, "Evolution"),
        "human-health-and-disease": ("hh", 7, "Human Health and Disease"),
        "microbes-in-human-welfare": ("mw", 8, "Microbes in Human Welfare"),
        "biotechnology-principles-and-processes": ("bp", 9, "Biotechnology: Principles and Processes"),
        "biotechnology-and-its-applications": ("ba", 10, "Biotechnology and its Applications"),
        "organisms-and-populations": ("op", 11, "Organisms and Populations"),
        "ecosystem": ("ec", 12, "Ecosystem"),
        "biodiversity-and-conservation": ("bc", 13, "Biodiversity and Conservation"),
    },
    # NCERT Class X (rationalised, 2023) chapter numbers.
    "science10": {
        "chemical-reactions-and-equations": ("cr", 1, "Chemical Reactions and Equations"),
        "acids-bases-and-salts": ("ab", 2, "Acids, Bases and Salts"),
        "metals-and-non-metals": ("mn", 3, "Metals and Non-metals"),
        "carbon-and-its-compounds": ("cc", 4, "Carbon and its Compounds"),
        "life-processes": ("lp", 5, "Life Processes"),
        "control-and-coordination": ("co", 6, "Control and Coordination"),
        "how-do-organisms-reproduce": ("rp", 7, "How do Organisms Reproduce?"),
        "heredity": ("he", 8, "Heredity"),
        "light-reflection-and-refraction": ("lr", 9, "Light: Reflection and Refraction"),
        "the-human-eye-and-the-colourful-world": ("ey", 10, "The Human Eye and the Colourful World"),
        "electricity": ("el", 11, "Electricity"),
        "magnetic-effects-of-electric-current": ("me", 12, "Magnetic Effects of Electric Current"),
        "our-environment": ("oe", 13, "Our Environment"),
    },
    "maths10": {
        "real-numbers": ("rn", 1, "Real Numbers"),
        "polynomials": ("po", 2, "Polynomials"),
        "pair-of-linear-equations-in-two-variables": ("pl", 3, "Pair of Linear Equations in Two Variables"),
        "quadratic-equations": ("qe", 4, "Quadratic Equations"),
        "arithmetic-progressions": ("ap", 5, "Arithmetic Progressions"),
        "triangles": ("tr", 6, "Triangles"),
        "coordinate-geometry": ("cg", 7, "Coordinate Geometry"),
        "introduction-to-trigonometry": ("it", 8, "Introduction to Trigonometry"),
        "some-applications-of-trigonometry": ("at", 9, "Some Applications of Trigonometry"),
        "circles": ("ci", 10, "Circles"),
        "areas-related-to-circles": ("ar", 11, "Areas Related to Circles"),
        "surface-areas-and-volumes": ("sv", 12, "Surface Areas and Volumes"),
        "statistics": ("st", 13, "Statistics"),
        "probability": ("pr", 14, "Probability"),
    },
}

# UP Board Class 12 Chemistry: the rationalised NCERT chapters, plus three the 2023 and 2024 UP
# papers still asked from the pre-2023 book, placed after them (old book numbers do not fit).
CHAPTERS["up-chemistry"] = {
    **CHAPTERS["chemistry"],
    "the-solid-state": ("ss", 11, "The Solid State (pre-2023 NCERT XII 1)"),
    "surface-chemistry": ("sc", 12, "Surface Chemistry (pre-2023 NCERT XII 5)"),
    "the-p-block-elements": ("pb", 13, "The p-Block Elements (pre-2023 NCERT XII 7)"),
}
CHAPTERS["up-physics"] = dict(CHAPTERS["physics"])
CHAPTERS["up-maths"] = dict(CHAPTERS["maths"])
CHAPTERS["up-biology"] = dict(CHAPTERS["biology"])
# Bihar Class 12 Physics: the rationalised chapters, plus Communication Systems, which the 2024 to
# 2026 BSEB papers still ask from the pre-2023 book.
CHAPTERS["bihar-physics"] = {
    **CHAPTERS["physics"],
    "communication-systems": ("cs", 15, "Communication Systems (pre-2023 NCERT XII 15)"),
}
# Bihar Class 12 Chemistry: the rationalised chapters, plus the six chapters the 2023 to 2026 BSEB
# papers still ask from the pre-2023 book (UP's three, numbered the same, and three more).
CHAPTERS["bihar-chemistry"] = {
    **CHAPTERS["up-chemistry"],
    "isolation-of-elements": ("gp", 14, "General Principles and Processes of Isolation of Elements (pre-2023 NCERT XII 6)"),
    "polymers": ("po", 15, "Polymers (pre-2023 NCERT XII 15)"),
    "chemistry-in-everyday-life": ("ce", 16, "Chemistry in Everyday Life (pre-2023 NCERT XII 16)"),
}
# Bihar Class 12 Maths: the rationalised chapters only (the 2023 to 2026 BSEB papers ask nothing
# from a dropped chapter).
CHAPTERS["bihar-maths"] = dict(CHAPTERS["maths"])
# MP Board Class 12 (2026-12-22): the rationalised chapters only. The one pre-2023 row (The Solid
# State, 2023) gets no page.
CHAPTERS["mp-chemistry"] = dict(CHAPTERS["chemistry"])
CHAPTERS["mp-physics"] = dict(CHAPTERS["physics"])
CHAPTERS["mp-maths"] = dict(CHAPTERS["maths"])
CHAPTERS["up-science10"] = dict(CHAPTERS["science10"])
CHAPTERS["up-maths10"] = dict(CHAPTERS["maths10"])

subj, slug = sys.argv[1], sys.argv[2]
db_subject, display, const_stem, pstem, cls, route, *rest = SUBJECTS[subj]
exam = rest[0] if rest else f"CBSE Class {cls}"
code, no, book = CHAPTERS[subj][slug]
roman = {10: "X", 12: "XII"}[cls]
prefix, cprefix, const = f"{pstem}-{code}", f"{pstem}{code}", f"{const_stem}_{code.upper()}"

chapter_ts = io.open(os.path.join("src", "app", "notes", route, slug, "_data", "chapter.ts"), encoding="utf-8").read()
m = re.search(r'chapterName:\s*"([^"]+)"', chapter_ts)
# The chip is visible text: a DB name such as "Light — Reflection and Refraction" keeps its em
# dash in chapterName, but the chip reads "Light: Reflection and Refraction notes" (voice ratchet).
chip = f"{m.group(1).replace(chr(0x2014), ':').replace(' :', ':')} notes"

# Child scripts print JSON that may carry a chapter name with an em dash: force UTF-8 so a
# Windows console code page (cp1252) cannot garble it.
UTF8_ENV = {**os.environ, "PYTHONIOENCODING": "utf-8"}
out = subprocess.run(
    [sys.executable, "scripts/notes-pipeline/cds-gk/reg-from-data.py", route, slug, db_subject, const, prefix,
     cprefix, chip, f"--exam={exam}"], capture_output=True, text=True, encoding="utf-8", env=UTF8_ENV)
if out.returncode:
    sys.exit(out.stderr or out.stdout)
spec = json.loads(out.stdout)
spec["display"] = display
spec["blurb"] = (f"{len(spec['pages'])} pages, one per NCERT section (the DB subtopics kept as they are, in book order).\n"
                 "Order matches `subtopicOrder`.")
spec_path = os.path.join("generated-papers", f"_reg-{prefix}.json")
io.open(spec_path, "w", encoding="utf-8", newline="\n").write(json.dumps(spec, ensure_ascii=False, indent=1))
r = subprocess.run([sys.executable, "scripts/notes-pipeline/cds-gk/register.py", spec_path], capture_output=True, text=True, encoding="utf-8", env=UTF8_ENV)
if r.returncode:
    sys.exit(r.stderr or r.stdout)
print(r.stdout.strip())

# Book position: one block per CBSE subject route, added after the mh-hsc-12-chemistry block.
p = os.path.join("src", "lib", "notes", "bookOrder.ts")
s = io.open(p, encoding="utf-8").read()
line = f'    {json.dumps(slug) if "-" in slug else slug}: {{ cls: {cls}, chapterNo: {no}, book: "NCERT {roman} {no} {book}" }},\n'
block_head = f'  "{route}": {{\n'
if block_head not in s:
    anchor = '  // JEE Mains Chemistry follows the rationalised NCERT books'
    s = s.replace(anchor, (f"  // {exam} {db_subject} (board notes): the rationalised NCERT Class {roman} book.\n"
                           f"  // Add each chapter as it ships.\n" + block_head + "  },\n" + anchor), 1)
start = s.index(block_head) + len(block_head)
# The block's OWN closing line; the body may still be empty, so never search for "\n  },".
end = s.index("  },\n", start)
body = s[start:end]
if f"NCERT {roman} {no} " not in body:
    entries = [l for l in body.splitlines(keepends=True) if l.strip()] + [line]
    entries.sort(key=lambda l: int(re.search(r"chapterNo: (\d+)", l).group(1)))
    s = s[:start] + "".join(entries) + s[end:]
    io.open(p, "w", encoding="utf-8", newline="").write(s)
    print("book position", route, slug, no)
