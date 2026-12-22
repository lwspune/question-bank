"""Give a /notes chapter a shorter title subject when its full one leaves no room for "Free PDF".

The chapter page title is "<chapter>: <subject> Notes (Free PDF)" at most 70 characters
(src/lib/notes/titles.ts). A long board subject ("Rajasthan Board Class 10 Social Science") pushes
long chapter names off that form, so the title drops the subject and two boards' pages of the same
chapter get the same title (tests/notes-titles.test.ts fails on both). This picks the first short
subject from SHORT[route] that fits and writes it as `titleSubject` on the registry entry.

  python scripts/notes-pipeline/cbse/title_subject.py <route> [<route> ...]   # backfill whole subjects

register.py calls apply() for each chapter it registers.
"""
import io
import re
import sys

TITLE_MAX = 70
CHAPTERS_TS = "src/lib/notes/chapters.ts"

# Shortest last. A subject not listed keeps its display name.
SHORT = {
    "bihar-10-maths": ["Bihar Board 10 Maths", "Bihar 10 Maths", "Bihar 10"],
    "bihar-10-science": ["Bihar Board 10 Science", "Bihar 10 Science", "Bihar 10"],
    "bihar-10-social-science": ["Bihar Board 10 SST", "Bihar 10 SST", "Bihar 10"],
    "rajasthan-10-maths": ["RBSE Class 10 Maths", "RBSE 10 Maths", "RBSE 10"],
    "rajasthan-10-science": ["RBSE Class 10 Science", "RBSE 10 Science", "RBSE 10"],
    "rajasthan-10-social-science": ["RBSE Class 10 SST", "RBSE 10 SST", "RBSE 10"],
    "karnataka-10-maths": ["Karnataka SSLC", "SSLC Maths", "SSLC"],
    "karnataka-10-science": ["Karnataka SSLC", "SSLC Science", "SSLC"],
    "karnataka-10-social-science": ["Karnataka SSLC", "SSLC SST", "SSLC"],
    "mp-12-biology": ["MP Board 12 Biology", "MP 12 Biology", "MP Board 12"],
    "mht-cet-biology": ["MHT-CET Bio", "MHT-CET"],
    "ctet-paper-2-english": ["CTET II English", "CTET II"],
    "ctet-paper-2-hindi": ["CTET II Hindi", "CTET II"],
    "ctet-paper-2-maths": ["CTET II Maths", "CTET II"],
    "ctet-paper-2-science": ["CTET II Science", "CTET II"],
    "ctet-paper-2-social-studies": ["CTET II SST", "CTET II"],
    "ugc-net-paper-1": ["UGC NET"],
}


def plain(name: str) -> str:
    return re.sub(r"\s+[\u2014\u2013]\s+", ", ", name)


def pick(route: str, display: str, name: str):
    """The title subject to write, or None when the display name already fits."""
    if len(f"{plain(name)}: {display} Notes (Free PDF)") <= TITLE_MAX:
        return None
    options = SHORT.get(route, [])
    for o in options:
        if len(f"{plain(name)}: {o} Notes (Free PDF)") <= TITLE_MAX:
            return o
    return options[-1] if options else None


ENTRY = re.compile(
    r'(subjectRoute: "(?P<route>[^"]+)",\s*subjectDisplay: "(?P<display>[^"]+)",)'
    r'(?P<ts>\s*titleSubject: "[^"]+",)?'
    r'(?P<rest>\s*chapterSlug: "(?P<slug>[^"]+)",\s*chipLabel: "(?P<chip>[^"]+)")'
)


def _name(chip: str) -> str:
    return chip[: -len(" notes")] if chip.endswith(" notes") else chip


def apply(routes, slug=None) -> int:
    s = io.open(CHAPTERS_TS, encoding="utf-8").read()
    changed = 0

    def sub(m):
        nonlocal changed
        if m.group("route") not in routes or (slug and m.group("slug") != slug):
            return m.group(0)
        ts = pick(m.group("route"), m.group("display"), _name(m.group("chip")))
        new_ts = f'\n    titleSubject: "{ts}",' if ts else ""
        if (m.group("ts") or "") != new_ts:
            changed += 1
        return m.group(1) + new_ts + m.group("rest")

    out = ENTRY.sub(sub, s)
    if out != s:
        io.open(CHAPTERS_TS, "w", encoding="utf-8", newline="").write(out)
    return changed


if __name__ == "__main__":
    n = apply(set(sys.argv[1:]))
    print(f"titleSubject set or changed on {n} chapter(s)")
