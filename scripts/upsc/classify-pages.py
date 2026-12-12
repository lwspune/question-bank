"""
Classify every page of a UPSC booklet as ENGLISH / HINDI / BLANK, so `englishPages`
in config.ts can be MEASURED rather than assumed.

    python scripts/upsc/classify-pages.py 2025-p2
    python scripts/upsc/classify-pages.py --all

WHY THIS EXISTS. `requirePaper` refuses a paper whose `englishPages` is empty,
because rendering a bilingual booklet blind feeds ~half Devanagari pages to a
transcription agent. The rule "English is at even 0-based indices from 2" was
verified on two booklets by eye; there are 20 more, spanning eleven years and at
least three scan generations, and 2016's Paper II is 40 pages where the rest are
48. Eyeballing 20 booklets is both slow and exactly the kind of check that
degrades when it gets boring.

HOW IT TELLS THE SCRIPTS APART, and why this particular signal.
Devanagari joins its letters along a continuous horizontal top bar (the
shirorekha), so a word is one long connected run of dark pixels. Latin letters
stand apart, so runs are short — a few pixels per stroke. Measuring the 95th
percentile of horizontal dark-run length therefore separates the two scripts
cleanly, and it does not care about scan quality, skew, font size or page
furniture the way OCR would.

CALIBRATED, NOT ASSUMED. `--calibrate` runs it against 2025-p2 and 2026-p1, whose
alternation was established by reading the pages, and reports whether the
detector reproduces it. A detector that has never been checked against a known
answer is not evidence.
"""

import json
import statistics
import sys
from pathlib import Path

import fitz
from PIL import Image
import io

HERE = Path(__file__).resolve().parent

P1_ROOT = Path(r"C:/Vilas/PYQVault/PYQs/UPSC/Paper_1/PYQPs")
P2_ROOT = Path(r"C:/Vilas/PYQVault/PYQs/UPSC/Paper-2")

# paperId -> (pdf path, kind). kind is only a HINT for the summary line; the
# classification itself is measured per page and never assumes a generation.
PAPERS = {
    "2026-p1": (P1_ROOT / "QP_CSP_2026_GENERAL_STUDIES_PAPER-I_25052026.pdf", "bilingual"),
    "2025-p1": (P1_ROOT / "CSE_P1_2025.pdf", "extract"),
    "2024-p1": (P1_ROOT / "CSE_P1_2024.pdf", "extract"),
    "2023-p1": (P1_ROOT / "CSE_P1_2023.pdf", "extract"),
    "2022-p1": (P1_ROOT / "CSE_P1_2022.pdf", "extract"),
    "2021-p1": (P1_ROOT / "CSE_P1_2021.pdf", "extract"),
    "2020-p1": (P1_ROOT / "CSE_P1_2020.pdf", "extract"),
    "2019-p1": (P1_ROOT / "CSE_P1_2019.pdf", "extract"),
    "2018-p1": (P1_ROOT / "CSE_P1_2018.pdf", "extract"),
    "2017-p1": (P1_ROOT / "CSE_P1_2017.pdf", "extract"),
    "2016-p1": (P1_ROOT / "CSE_P1_2016.pdf", "extract"),
    "2026-p2": (P2_ROOT / "QP_CSP_2026_GENERAL_STUDIES_PAPER-II_25052026.pdf", "bilingual"),
    "2025-p2": (P2_ROOT / "QP-CSP-25-GENERAL-STUDIES-PAPER-II-26052025.pdf", "bilingual"),
    "2024-p2": (P2_ROOT / "QP-CSP-24-GENERAL-STUDIES-PAPER-II-180624.pdf", "bilingual"),
    "2023-p2": (P2_ROOT / "QP_CS_Pre_Exam_2023_GENERAL_STUDIES_PAPER_II_280523.pdf", "bilingual"),
    "2022-p2": (P2_ROOT / "GENERAL STUDIES PAPER II.pdf", "bilingual"),
    "2021-p2": (P2_ROOT / "QP-CSP-21-GeneralStudiesPaper-II-121021.pdf", "bilingual"),
    "2020-p2": (P2_ROOT / "CSP_2020_GS_Paper-2.pdf", "bilingual"),
    "2019-p2": (P2_ROOT / "csp-p2.pdf", "bilingual"),
    "2018-p2": (P2_ROOT / "QP-CSP-18-GS-II-C.pdf", "bilingual"),
    "2017-p2": (P2_ROOT / "CSP-17-GS_PAPER-II-C.pdf", "bilingual"),
    "2016-p2": (P2_ROOT / "GENERAL_STUDIES_PAPER-II.pdf", "bilingual"),
}

DPI = 100          # enough for run-length structure; 5x cheaper than transcription DPI
DARK = 160         # a pixel this dark or darker is ink
MIN_RUN = 3        # ignore 1-2px speckle when measuring runs
BLANK_INK = 0.004  # below this fraction of dark pixels the page carries no text
DEVA_RUN = 13      # p95 run length at 100 DPI above which the script is Devanagari


def measure(page) -> dict:
    """Ink fraction and the 95th-percentile horizontal dark-run length."""
    pix = page.get_pixmap(dpi=DPI)
    im = Image.open(io.BytesIO(pix.tobytes("png"))).convert("L")
    W, H = im.size
    # Trim the page furniture: the header/footer band carries the booklet code and
    # folio, which are Latin on EVERY page including the Hindi ones, and would
    # drag a Hindi page's score down.
    im = im.crop((int(W * 0.05), int(H * 0.12), int(W * 0.95), int(H * 0.90)))
    px = im.load()
    w, h = im.size

    dark = 0
    runs = []
    for y in range(0, h, 2):  # every other row: the statistic is stable and it halves the cost
        run = 0
        for x in range(w):
            if px[x, y] < DARK:
                dark += 1
                run += 1
            else:
                if run >= MIN_RUN:
                    runs.append(run)
                run = 0
        if run >= MIN_RUN:
            runs.append(run)

    total = w * (h // 2 + 1)
    ink = dark / total if total else 0.0

    # Two-column-ness. A QUESTION page is set in two columns and therefore has a
    # near-empty vertical gutter down the middle; a COVER or an INSTRUCTIONS page
    # is a single full-width column and has none.
    #
    # This is the signal that separates a question page from the back cover, and
    # it is needed: the back cover carries the English instructions, so a
    # script-only detector calls it English and it slips into `englishPages`.
    # Measured as the lowest windowed MEDIAN ink over the middle 40% — median
    # rather than mean because Paper II prints a vertical rule down the gutter
    # whose mean is indistinguishable from body text.
    col = [0] * w
    for x in range(w):
        c = 0
        for y in range(0, h, 4):
            if px[x, y] < DARK:
                c += 1
        col[x] = c
    half, lo, hi = 25, int(w * 0.30), int(w * 0.70)
    gutter = min(
        statistics.median(col[max(0, x - half): min(w, x + half + 1)])
        for x in range(lo, hi)
    )
    rows_sampled = h // 4 + 1
    gutter_frac = gutter / rows_sampled if rows_sampled else 1.0

    if not runs:
        return {"ink": ink, "p95": 0.0, "runs": 0, "gutter": gutter_frac}
    runs.sort()
    p95 = runs[min(len(runs) - 1, int(len(runs) * 0.95))]
    return {"ink": ink, "p95": float(p95), "runs": len(runs), "gutter": gutter_frac}


# Above this fraction of sampled rows carrying ink at the page's clearest middle
# column, there is no gutter — the page is single-column, i.e. a cover or an
# instructions page, not a question page.
NO_GUTTER = 0.06


def classify(m: dict) -> str:
    if m["ink"] < BLANK_INK:
        return "BLANK"
    if m["gutter"] > NO_GUTTER:
        return "COVER"
    return "HINDI" if m["p95"] >= DEVA_RUN else "ENGLISH"


def cover_suspects(pages: list) -> list:
    """Pages called COVER whose SCRIPT signal says they are English text.

    THIS IS THE SHARPER VERSION OF `parity_gaps`, and it catches the case parity
    structurally cannot. `classify` rejects a page as COVER on the GUTTER test —
    no clear vertical channel means single-column, so a cover or instructions
    page. But a question page that prints a vertical rule with its columns set
    tight against it has no clear channel either, and is thrown out the same way.

    Parity finds such a page only when it falls INSIDE the run. On 2019-p2 the
    very first English page (index 2, carrying items 1-3) was rejected this way,
    and because it sits at the START of the run nothing about the surviving
    pages looked irregular — `evens(4, 42)` is a perfectly plausible list. The
    error was caught only because a transcription agent noticed its band was
    supposed to begin at item 1 and did not.

    The discriminator is that the two tests disagree: run-length puts the page
    squarely in the Latin range while the gutter test calls it single-column.
    Measured on 2019-p2, both real question pages scored p95run=8 against Hindi's
    14-25, and the genuine covers scored 23, 24 and 21.

    Index 0 and the final page are excluded: they are covers by position, and the
    back cover's furniture can score in the Latin range (2019-p2's reads 11).
    """
    if len(pages) < 4:
        return []
    last = len(pages) - 1
    return [
        p["index"]
        for p in pages
        if p["kind"] == "COVER"
        and p["index"] not in (0, last)
        and p["p95"] < DEVA_RUN
    ]


def run(paper_id: str, verbose: bool = False) -> dict:
    pdf, hint = PAPERS[paper_id]
    if not pdf.exists():
        raise SystemExit(f"missing: {pdf}")
    doc = fitz.open(str(pdf))
    pages = []
    for i in range(doc.page_count):
        m = measure(doc[i])
        pages.append({"index": i, **m, "kind": classify(m)})
    doc.close()

    english = [p["index"] for p in pages if p["kind"] == "ENGLISH"]
    # The cover is English-furniture-heavy on some booklets and Hindi on others;
    # it is always index 0 and never carries questions.
    english = [i for i in english if i != 0]

    out = {
        "paper": paper_id,
        "hint": hint,
        "pageCount": len(pages),
        "english": english,
        "hindi": [p["index"] for p in pages if p["kind"] == "HINDI"],
        "blank": [p["index"] for p in pages if p["kind"] == "BLANK"],
        "cover": [p["index"] for p in pages if p["kind"] == "COVER"],
        "pages": pages,
    }
    if verbose:
        for p in pages:
            print(f"  p{p['index']:02d} {p['kind']:8s} ink={p['ink']:.4f} p95run={p['p95']:.0f} gutter={p['gutter']:.3f}")
    return out


def fmt(seq):
    """Compact a page list, and say whether it is a clean even/odd run."""
    if not seq:
        return "(none)"
    if len(seq) > 6:
        step = {b - a for a, b in zip(seq, seq[1:])}
        shape = f"step {step.pop()}" if len(step) == 1 else "irregular"
        return f"{seq[0]}..{seq[-1]} ({len(seq)} pages, {shape})"
    return str(seq)


def parity_outliers(english: list) -> list:
    """Pages that break the booklet's own Hindi/English alternation.

    WHY THIS EXISTS, and why it beats tuning the threshold. `classify` decides
    on script alone: Devanagari joins its letters along the shirorekha, so a
    Hindi page has long horizontal dark runs. That signal COLLAPSES on a page
    with little prose — and CSAT Paper II is full of such pages, where the item
    is `51x27x35x62x75`, a letter-analogy string, or four bare numeric options
    with a few Hindi connectives around them.

    Measured on 2020-p2, whose alternation was then established by reading the
    pages: the Hindi p33 scored p95run=8 against English pages' 6-8 and Hindi
    pages' 14-22. It is INSIDE the English range, so there is no threshold and
    no "uncertain" band that separates it. Run length cannot answer this.

    The alternation can. A bilingual booklet prints each item twice, Hindi then
    English, so the English pages are all of one parity with no exceptions. Any
    page breaking that parity is a misclassification until a human says
    otherwise — which is a far stronger statement than a run-length score.

    Returns the minority-parity pages, or [] when the run is clean.
    """
    if len(english) < 4:
        return []
    evens = [i for i in english if i % 2 == 0]
    odds = [i for i in english if i % 2 == 1]
    # Only meaningful when one parity clearly dominates; a genuinely mixed list
    # is a different problem and must not be reported as a few stray pages.
    if not evens or not odds:
        return []
    minority = odds if len(evens) > len(odds) else evens
    return minority if len(minority) * 4 <= len(english) else []


def parity_gaps(english: list) -> list:
    """Pages of the DOMINANT parity that are missing from the middle of the run.

    THE ASYMMETRY THIS EXISTS FOR, and it is the whole point. `parity_outliers`
    catches a page wrongly ADDED to the English list. It is structurally blind to
    one wrongly LEFT OUT, because a missing page does not break parity — the
    surviving pages are all still even.

    And the missing case is the more damaging one. An extra page gets a
    Devanagari image in front of a transcriber, who says so. A MISSING page just
    silently removes ~5 items from the paper, and the only thing downstream that
    would notice is the merge's coverage gate, long after the transcription pass
    has been spent.

    Measured on 2019-p2: page 14 is a genuine English question page carrying
    items 22-25, and `classify` called it COVER — not on the script signal, which
    read 8 and is squarely English, but on the GUTTER test. That page prints a
    vertical rule with the columns set tight against it, so the windowed median
    ink never drops below NO_GUTTER (0.097 against 0.005-0.058 on its siblings).
    No script-based rule can see that, and parity alone could not either.

    Returns the absent same-parity indices strictly inside the run, or [].
    """
    if len(english) < 4:
        return []
    evens = [i for i in english if i % 2 == 0]
    odds = [i for i in english if i % 2 == 1]
    major = evens if len(evens) >= len(odds) else odds
    if len(major) < 4:
        return []
    lo, hi = min(major), max(major)
    return [i for i in range(lo, hi + 1, 2) if i not in set(major)]


CALIBRATION = {
    # Established by reading the pages during the 2025 pilot.
    "2025-p2": list(range(2, 43, 2)),
    "2025-p1": list(range(1, 22)),
}

# Booklets where `classify` is KNOWN to over-report, and the parity check is what
# catches it. Kept separate from CALIBRATION on purpose: these are not answers the
# detector reproduces, they are answers it gets WRONG in a way the warning must
# keep flagging. Folding them into CALIBRATION would turn --calibrate permanently
# red, which trains people to ignore it.
#
# 2020-p2: pages 29 and 33 were opened and are Hindi (items 56-60 appear in Hindi
# on p33 and in English on p34). Both are math/analogy pages carrying too little
# Devanagari for the run-length signal.
PARITY_CASES = {
    "2020-p2": [29, 33],
}

# Booklets where a genuine English question page was rejected as COVER by the
# gutter test. 2019-p2's index 2 is the expensive one: it carries items 1-3 and
# sits at the START of the run, where no parity or gap check can see it — the
# surviving pages still look like a clean even alternation. It was caught only
# because a transcription agent's band was supposed to open at item 1.
COVER_CASES = {
    "2019-p2": [2, 14],
}


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    flags = {a for a in sys.argv[1:] if a.startswith("--")}

    if "--calibrate" in flags:
        print("CALIBRATION — against booklets whose answer was established by reading them\n")
        ok = True
        for pid, expected in CALIBRATION.items():
            got = run(pid)["english"]
            match = got == expected
            ok &= match
            print(f"  {pid}: {'MATCH' if match else 'MISMATCH'}")
            if not match:
                print(f"    expected {fmt(expected)}")
                print(f"    got      {fmt(got)}")
                print(f"    missing  {sorted(set(expected) - set(got))}")
                print(f"    extra    {sorted(set(got) - set(expected))}")
        print("\nPARITY WARNING — booklets the detector gets wrong, which the warning must catch\n")
        for pid, expected in PARITY_CASES.items():
            got = parity_outliers(run(pid)["english"])
            match = got == expected
            ok &= match
            print(f"  {pid}: {'CATCHES IT' if match else 'MISSED IT'}  (flagged {got}, expected {expected})")
            if not match:
                print("    the alternation check no longer flags a page known to be Hindi.")

        print("\nCOVER-AS-ENGLISH — question pages the GUTTER test throws out\n")
        for pid, expected in COVER_CASES.items():
            got = cover_suspects(run(pid)["pages"])
            match = got == expected
            ok &= match
            print(f"  {pid}: {'CATCHES IT' if match else 'MISSED IT'}  (flagged {got}, expected {expected})")
            if not match:
                print("    a page known to carry questions is no longer flagged; items can vanish.")

        print(f"\n{'detector reproduces every known answer' if ok else 'DETECTOR IS NOT TRUSTWORTHY'}")
        sys.exit(0 if ok else 1)

    targets = args if args else (list(PAPERS) if "--all" in flags else [])
    if not targets:
        raise SystemExit("name a paper, or pass --all / --calibrate")

    results = {}
    suspect = False
    for pid in targets:
        r = run(pid, verbose="--verbose" in flags)
        results[pid] = r
        print(
            f"{pid:9s} {r['pageCount']:2d}pp  "
            f"EN {fmt(r['english']):34s}  HI {len(r['hindi']):2d}  BLANK {len(r['blank']):2d}  COVER {len(r['cover']):2d}"
        )
        cov = cover_suspects(r["pages"])
        if cov:
            suspect = True
            print(
                f"          !! {len(cov)} page(s) called COVER but reading as ENGLISH TEXT: {cov}\n"
                f"             Their run-length is in the Latin range; they were rejected by the\n"
                f"             GUTTER test, which a question page fails when it prints a vertical\n"
                f"             rule with the columns tight against it. OPEN THEM. If one sits at\n"
                f"             the START or END of the run, nothing else here can detect it —\n"
                f"             the surviving pages still look like a clean alternation."
            )

        gaps = parity_gaps(r["english"])
        if gaps:
            suspect = True
            print(
                f"          !! {len(gaps)} page(s) MISSING from the run: {gaps}\n"
                f"             These sit on the same parity as the English pages and inside their\n"
                f"             range, so a question page was almost certainly dropped — most often\n"
                f"             by the GUTTER test rather than the script test (a page whose columns\n"
                f"             sit tight against a printed rule reads as single-column). OPEN THEM.\n"
                f"             A page wrongly EXCLUDED loses ~5 items silently; nothing downstream\n"
                f"             notices until the merge's coverage gate."
            )

        outliers = parity_outliers(r["english"])
        if outliers:
            suspect = True
            clean = [i for i in r["english"] if i not in outliers]
            print(
                f"          !! {len(outliers)} page(s) break the alternation: {outliers}\n"
                f"             Every other English page here is "
                f"{'even' if clean and clean[0] % 2 == 0 else 'odd'}-indexed. A bilingual booklet\n"
                f"             prints each item twice, so there are no exceptions — these are\n"
                f"             almost certainly HINDI pages whose script signal collapsed because\n"
                f"             the page is mostly numerals (see parity_outliers).\n"
                f"             OPEN THEM before using this list. Without the outliers the run is\n"
                f"             {fmt(clean)}."
            )

    if suspect:
        print(
            "\n!! At least one paper above has pages breaking the alternation. Do NOT paste its\n"
            "   page list into config.ts unmodified — feeding a Devanagari page to a transcription\n"
            "   agent produces a silently missing item, not an error."
        )

    if "--json" in flags:
        (HERE / "out" / "page-classification.json").write_text(
            json.dumps(results, indent=2), encoding="utf-8"
        )
        print(f"\nwrote {HERE / 'out' / 'page-classification.json'}")


if __name__ == "__main__":
    main()
