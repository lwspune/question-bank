"""
Cut every figure a CUET transcription asks for, from its page JPG.
    python -P scripts/cuet/crop.py <paper-id>        e.g. 2026-physics
A row's `figure` is {file: "qNN.png", page: "17" (the JPG's number), region:
[left, top, right, bottom] in that JPG's pixels, note}. The page JPGs are
AglaSem's 100 dpi viewer images, so each crop is enlarged 2x (Lanczos) for the
site. Crops go to SOURCE_ROOT/figures/<paper>/; LOOK at each against its note
before the commit (AglaSem's grey watermark must not cross a figure).
"""
import json
import os
import sys
from PIL import Image

SOURCE_ROOT = r"C:\Vilas\PYQVault\PYQs\CUET_UG"
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FOLDERS = {"general-test": {2026: "General_Aptitude_Test"}, "mathematics": {2023: "Maths"},
           "accountancy": {2023: "Accountancy_Book_Keeping"},
           "economics": {2025: "Economics_and_Business_Economics", 2026: "Economics_and_Business_Economics"},
           "business-studies": {}}
DEFAULT = {"english": "English", "general-test": "General_Test", "physics": "Physics", "chemistry": "Chemistry",
           "mathematics": "Mathematics", "biology": "Biology", "accountancy": "Accountancy",
           "economics": "Economics", "business-studies": "Business_Studies"}


def main() -> None:
    pid = sys.argv[1]
    year, subject = int(pid[:4]), pid[5:]
    folder = FOLDERS.get(subject, {}).get(year, DEFAULT[subject])
    paper = json.load(open(os.path.join(REPO, "scripts", "cuet", "data", f"{pid}.questions.json"), encoding="utf-8"))
    out = os.path.join(SOURCE_ROOT, "figures", pid)
    os.makedirs(out, exist_ok=True)
    for row in paper["rows"]:
        fig = row.get("figure")
        if not fig:
            continue
        src = Image.open(os.path.join(SOURCE_ROOT, str(year), folder, f"{int(fig['page']):02d}.jpg")).convert("RGB")
        l, t, r, b = fig["region"]
        if not (0 <= l < r <= src.width and 0 <= t < b <= src.height):
            sys.exit(f"Q{row['ref']}: region {fig['region']} is outside the {src.size} page")
        crop = src.crop((l, t, r, b))
        crop = crop.resize((crop.width * 2, crop.height * 2), Image.LANCZOS)
        crop.save(os.path.join(out, fig["file"]))
        print(f"Q{row['ref']}: {fig['file']} {crop.size}")


if __name__ == "__main__":
    main()
