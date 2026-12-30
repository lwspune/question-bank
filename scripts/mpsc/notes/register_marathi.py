"""Register the Marathi grammar notes (src/app/notes/mpsc-marathi): one entry per drafted chapter.

One set of pages serves all nine MPSC exams: registered under Group C Combined Mains (the exam whose
papers cover every topic), with the others in `alsoExams`. An exam is left out of a chapter it has
never asked. Page lists come from each chapter.ts, so they cannot drift. Idempotent.

  python scripts/mpsc/notes/register_marathi.py     # repo root
"""
import io, json, os, re, subprocess, sys

ROUTE = "mpsc-marathi"
BASE = os.path.join("src", "app", "notes", ROUTE)
HOME = "MPSC Group C Combined Mains"
OTHERS = ["MPSC Group B & C Prelims", "MPSC Group B Combined Mains", "MPSC PSI Mains", "MPSC STI Mains", "MPSC ASO Mains",
          "MPSC State Services Mains", "MPSC Agriculture Service Prelims", "MPSC Forest Service Prelims"]
# slug: (page abbreviation, chip and title name, exams that never asked the chapter)
CHAPTERS = [
    ("varnavichar-sandhi", "vs", "वर्णविचार व संधी", []),
    ("shabdanchya-jati", "sj", "शब्दांच्या जाती", []),
    ("ling-vachan-vibhakti", "lv", "लिंग, वचन व विभक्ती", []),
    ("kaal", "kl", "काळ", ["MPSC Forest Service Prelims"]),
    ("prayog", "py", "प्रयोग", []),
    ("samas", "sm", "समास", []),
    ("shabdasiddhi", "sd", "शब्दसिद्धी", []),
    ("vakyavichar", "vk", "वाक्यप्रकार व वाक्यपृथक्करण", []),
    ("vakprachar-mhani", "vm", "वाक्प्रचार व म्हणी", []),
    ("samanarthi-viruddharthi", "sv", "समानार्थी व विरुद्धार्थी शब्द", []),
    ("shabdasamuhabaddal-ek-shabd", "sh", "शब्दसमूहाबद्दल एक शब्द", []),
    ("shuddhalekhan-viramchinhe", "sl", "शुद्धलेखन व विरामचिन्हे", []),
    ("shabdashakti-alankar", "al", "शब्दशक्ती व अलंकार", ["MPSC Agriculture Service Prelims"]),
    ("marathi-bhasha-sahitya", "bs", "मराठी भाषा व साहित्य",
     ["MPSC Group B & C Prelims", "MPSC Agriculture Service Prelims", "MPSC Forest Service Prelims"]),
]

os.makedirs("generated-papers", exist_ok=True)
for slug, ab, name, never in CHAPTERS:
    data = os.path.join(BASE, slug, "_data")
    src = io.open(os.path.join(data, "chapter.ts"), encoding="utf-8").read()
    order = re.findall(r'"([^"]+)"', re.search(r"subtopicOrder:\s*\[([^\]]*)\]", src, re.S).group(1))
    const = f"MPM_{ab.upper()}"
    pages = [[s, s.removeprefix(f"mpm-{ab}-"), f"{const}_{s.removeprefix(f'mpm-{ab}-').upper().replace('-', '_')}_NOTE"] for s in order]
    for _, f, e in pages:
        if f"export const {e}:" not in io.open(os.path.join(data, f + ".ts"), encoding="utf-8").read():
            sys.exit(f"{slug}/{f}.ts does not export {e}")
    drafted = {f[:-3] for f in os.listdir(data) if f.endswith(".ts")} - {"chapter", "index"}
    if drafted != {p[1] for p in pages}:
        sys.exit(f"{slug}: pages on disk and subtopicOrder differ: {drafted ^ {p[1] for p in pages}}")
    spec = {
        "route": ROUTE, "exam": HOME, "alsoExams": [e for e in OTHERS if e not in never], "subject": "Marathi",
        "display": "MPSC Marathi", "slug": slug, "const": const, "chip": f"{name} notes", "titleName": name,
        "prefix": f"mpm-{ab}", "cprefix": f"mpm{ab}", "pages": pages,
        "blurb": "Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.",
    }
    path = os.path.join("generated-papers", f"_mpm_reg_{ab}.json")
    io.open(path, "w", encoding="utf-8").write(json.dumps(spec, ensure_ascii=False, indent=1))
    subprocess.run([sys.executable, "scripts/notes-pipeline/cds-gk/register.py", path], check=True)
