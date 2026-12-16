"""
Extract what the merged MPSC scan gives for free, per paper:

  python scripts/mpsc/extract.py keys [prefix]   # data/<id>.keytokens.json from each key's text layer ("ssp" / "fsp" / "asp" = that exam only)
  python scripts/mpsc/extract.py render <id>     # data/pages/<id>/p<NNN>.png for transcription
  python scripts/mpsc/extract.py figures <id>    # data/figures/<id>/q<N>.png from each merged question's figure box

Page ranges are mirrored from config.ts (PAPERS) - keep the two in step; the
TS side is the source of truth and `merge.ts` re-checks every paper it reads.

The key text layer is a clean stream of `q, A, B, C, D` groups (parsed and
validated in lib.ts `parseKeyTokens`). The one image-only key (2019-c) is
skipped here and transcribed by hand.
"""
import json
import os
import sys

import fitz

# Papers whose scan is a third-party copy with a printed watermark across the
# page. fsp-2014 is an AglaSem copy: a faint light-blue and light-yellow
# ".com" logo sits under several aptitude figures. The figures themselves are
# black print, so a LIGHT, COLOURED pixel is watermark and becomes white; black
# lines, grey anti-aliasing and solid black fills stay (2026-11-02).
WATERMARKED = {"fsp-2014": "AglaSem logo", "ssp-2023": "text showing through from the back of the page", "2017-c-ta": "text showing through from the back of the page", "2017-c-clerk": "text showing through from the back of the page", "ssp-csat-2025": "the photo's grey-blue page tint", "ssp-2025": "the photo's grey-blue page tint", "ssp-csat-2024": "the photo's grey-blue page tint", "gbm-p2-2023": "text showing through from the back of the page"}


def dewatermark(path):
    import numpy as np
    from PIL import Image

    a = np.asarray(Image.open(path).convert("RGB")).astype(np.int16)
    spread = a.max(axis=2) - a.min(axis=2)
    # Coloured and light, or simply near-white (the palest edge of the logo is
    # almost grey, so the colour test alone leaves a ghost of it).
    hit = ((spread > 8) & (a.max(axis=2) > 150)) | (a.min(axis=2) > 205)
    a[hit] = 255
    Image.fromarray(a.astype(np.uint8)).save(path)
    return int(hit.sum())

SRC = r"C:/Users/vilas/Downloads/Group B & C Pre Papers 2017 to 2024.pdf"
HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "data")

PAPERS = {
    "2017-b": ((1, 32), (33, 34)),
    "2018-b": ((35, 82), (83, 84)),
    "2019-b": ((85, 124), (125, 126)),
    "2020-b": ((129, 168), (127, 128)),
    "2021-b": ((169, 208), (209, 210)),
    "2022-b": ((211, 250), (251, 252)),
    "2017-c": ((253, 288), (289, 290)),
    "2018-c": ((292, 323), (324, 325)),
    "2019-c": ((326, 361), (362, 363)),
    "2021-c": ((364, 395), (396, 397)),
    "2022-c": ((398, 429), (430, 431)),
    "2023-bc": ((432, 471), (472, 473)),
    "2024-b": ((474, 513), (514, 515)),
    "2024-c": ((516, 555), (556, 557)),
}
# State Services Prelims GS Paper I: booklets in their own scan, each final key
# in its own 2-page PDF (config.ts SSP_PAPERS). 2019's key is a "Print to PDF"
# image with no text layer, so it is transcribed by hand.
SSP_SRC = r"C:/Users/vilas/Downloads/MPSC Rajyaseva PYQ by ACHIEVERS MENTORSHIP.pdf"
SSP_KEY_DIR = r"C:/Users/vilas/Downloads/mpsc-ssp-final-keys"
SSP_PAPERS = {
    "ssp-2022": (1, 40),
    "ssp-2021": (41, 88),
    "ssp-2020": (89, 136),
    "ssp-2019": (137, 184),
    "ssp-2017": (185, 232),
    "ssp-2018": (233, 276),
    "ssp-2016": (277, 316),
    "ssp-2015": (317, 364),
    "ssp-2013": (365, 412),
    "ssp-2014": (413, 460),
}
# CSAT Paper II (config.ts SSP_CSAT_PAPERS): booklet file year, booklet pages.
# The 2017 booklet came 2026-12-08 (mpscmaterial.com SSP_2017_P2.pdf); the file
# that had been paper-2017.pdf was the 2018 booklet and is now paper-2018.pdf.
SSP_CSAT_DIR = r"C:/Users/vilas/Downloads/mpsc-ssp-csat"
SSP_CSAT_PAPERS = {
    "ssp-csat-2022": (2022, 64),
    "ssp-csat-2021": (2021, 56),
    "ssp-csat-2020": (2020, 64),
    "ssp-csat-2019": (2019, 56),
    "ssp-csat-2018": (2018, 56),
    "ssp-csat-2017": (2017, 64),
    "ssp-csat-2016": (2016, 56),
    "ssp-csat-2015": (2015, 56),
    "ssp-csat-2014": (2014, 48),
    "ssp-csat-2013": (2013, 48),
}
# Forest (fsp) + Agriculture (asp) Service Prelims: the back of the merged
# MAINS scan, each key straight after its booklet (config.ts FSP/ASP_PAPERS).
MERGED_SRC = r"C:/Vilas/PYQVault/PYQs/MPSC/All PYQ mar eng (1).pdf"
MERGED_PAPERS = {
    "fsp-2014": ((741, 772), (773, 774)),
    "fsp-2016": ((775, 814), (815, 816)),
    "fsp-2017": ((817, 856), (857, 858)),
    "fsp-2018": ((859, 890), (891, 892)),
    "asp-2011": ((893, 939), (940, 943)),
    "asp-2012": ((944, 983), (984, 987)),
    "asp-2016": ((988, 1019), (1020, 1021)),
    "asp-2017": ((1022, 1045), (1046, 1047)),
    "asp-2018": ((1048, 1079), (1080, 1081)),
}
# State Services 2023-2025 (config.ts SSP_2023_DIR): each booklet and key its
# own PDF, paper-<gs|csat>-<year>.pdf / key-<gs|csat>-<year>.pdf, booklet pages 1..n.
SSP_2023_DIR = r"C:/Users/vilas/Downloads/mpsc-ssp-2023-2025"
SSP_2023_PAPERS = {
    "ssp-2023": ("gs", 2023, 46),
    "ssp-2024": ("gs", 2024, 45),
    "ssp-2025": ("gs", 2025, 46),
    "ssp-csat-2023": ("csat", 2023, 64),
    "ssp-csat-2024": ("csat", 2024, 43),
    "ssp-csat-2025": ("csat", 2025, 52),
}
# MPSC's own files from mpsc.gov.in (2026-11-04): the 2026 booklets and final
# keys, and the FINAL keys of the 2025 papers, which shipped on the first key.
MPSC_2026_DIR = r"C:/Users/vilas/Downloads/mpsc-2026"
FINAL_KEY_2025 = {"ssp-2025": "key-gs-2025-final.pdf", "ssp-csat-2025": "key-csat-2025-final.pdf"}
# The 2026 sittings (and Group B/C 2025, sat Jan 2026): (booklet file, pages, key file).
MPSC_2026_PAPERS = {
    "ssp-2026": ("paper-gs-2026.pdf", 48, "key-gs-2026.pdf"),
    "ssp-csat-2026": ("paper-csat-2026.pdf", 40, "key-csat-2026.pdf"),
    "2025-b": ("paper-gb-2025.pdf", 40, "key-gb-2025.pdf"),
    "2025-c": ("paper-gc-2025.pdf", 40, "key-gc-2025.pdf"),
    "2026-b": ("paper-gb-2026.pdf", 40, "key-gb-2026.pdf"),
}
# Group B & C prelims 2015-2017 from mpscmaterial.com (config.ts MPSC_2015_DIR):
# (booklet file, pages, key file[, key pages]); a key is 2 pages unless given.
MPSC_2015_DIR = r"C:/Users/vilas/Downloads/mpsc-2015-2017"
MPSC_2015_PAPERS = {
    "2015-aso": ("paper-aso-2015.pdf", 44, "key-aso-2015.pdf"),
    "2015-sti": ("paper-sti-2015.pdf", 48, "key-sti-2015.pdf"),
    "2016-aso": ("paper-aso-2016.pdf", 48, "key-aso-2016.pdf"),
    "2016-sti": ("paper-sti-2016.pdf", 48, "key-sti-2016.pdf"),
    "2016-psi": ("paper-psi-2016.pdf", 44, "key-psi-2016.pdf"),
    "2017-c-clerk": ("paper-clerk-2017.pdf", 16, "key-clerk-2017.pdf"),
    "2017-c-ta": ("paper-ta-2017.pdf", 16, "key-ta-2017.pdf"),
    # The single-stage Group C papers: 200 questions, a 4-page key (2026-12-08).
    "2015-c-clerk": ("paper-clerk-2015.pdf", 44, "key-clerk-2015.pdf", 4),
    "2015-c-ta": ("paper-ta-2015.pdf", 72, "key-ta-2015.pdf", 4),
    "2016-c-ta": ("paper-ta-2016.pdf", 64, "key-ta-2016.pdf", 4),
}
# Group B Mains 2019-2023 from mpscmaterial.com (config.ts MAINS_PAPERS): each
# booklet and final key its own file, under the site's own names.
MAINS_2019_DIR = r"C:/Vilas/PYQVault/PYQs/MPSC/Group B Mains 2019-2023"
MAINS_P2_OLD_DIR = r"C:/Vilas/PYQVault/PYQs/MPSC/Mains Paper 2 2011-2018"
MAINS_GROUP_C_DIR = r"C:/Vilas/PYQVault/PYQs/MPSC/Group C Mains 2018-2025"
_SS = "MPSC-Subordinate-Services-Mains"
MAINS_2019_PAPERS = {
    "gbm-p1-2019": (f"{_SS}-2019-Combined-Paper-1", 24, f"{_SS}-2019-Combined-Paper-1-Final-Key"),
    "gbm-p1-2020": (f"{_SS}-2020-Combined-Paper-1", 28, "MPSC-Combined-Mains-2020-Paper-1-Final-Key"),
    "gbm-p1-2021": (f"{_SS}-2021-Combined-Paper-1", 24, f"{_SS}-2021-Combined-Paper-1-Final-Key"),
    "gbm-p1-2022": (f"{_SS}-2022-Combined-Paper-1", 32, f"{_SS}-2022-Combined-Paper-1-Final-Key"),
    "gbm-p1-2023": ("MPSC-Group-B-Mains-2023-Paper-1", 24, "MPSC-Group-B-Mains-2023-Paper-1-Final-Key"),
    "gbm-p2-2023": ("MPSC-Group-B-Mains-2023-Paper-2", 40, "MPSC-Group-B-Mains-2023-Paper-2-Final-Key"),
    "gbm-p1-2024": ("MPSC-Group-B-Mains-2024-Paper-1", 32, "MPSC-Group-B-Mains-2024-Paper-1-Final-Key"),
    "gbm-p2-2024": ("MPSC-Group-B-Mains-2024-Paper-2", 40, "MPSC-Group-B-Mains-2024-Paper-2-Final-Key"),
    "gbm-p1-2025": ("MPSC-Group-B-Mains-2025-Paper-1", 24, "MPSC-Group-B-Mains-2025-Paper-1-Final-Key"),
    "gbm-p2-2025": ("MPSC-Group-B-Mains-2025-Paper-2", 40, "MPSC-Group-B-Mains-2025-Paper-2-Final-Key"),
    "psim-2019": ("MPSC-PSI-Mains-2019-Paper-2", 48, "MPSC-PSI-Mains-2019-Paper-2-Final-Key"),
    "psim-2020": ("MPSC-PSI-Mains-2020-Paper-2", 44, "MPSC-PSI-Mains-2020-Paper-2-Final-Key"),
    "psim-2021": ("MPSC-PSI-Mains-2021-Paper-2", 40, "MPSC-PSI-Mains-2021-Paper-2-Final-Key-"),
    "psim-2022": ("MPSC-PSI-Mains-2022-Paper-2", 48, "MPSC-PSI-Mains-2022-Paper-2-Final-Key"),
    "stim-2019": ("MPSC-STI-Mains-2019-Paper-2", 44, "MPSC-STI-Mains-2019-Paper-2-Final-Key"),
    "stim-2020": ("MPSC-STI-Mains-2020-Paper-2", 32, "MPSC-STI-Mains-2020-Paper-2-Final-Key"),
    "stim-2021": ("MPSC-STI-Mains-2021-Paper-2", 52, "MPSC-STI-Mains-2021-Paper-2-Final-Key"),
    "stim-2022": ("MPSC-STI-Mains-2022-Paper-2", 56, "MPSC-STI-Mains-2022-Paper-2-Final-Key"),
    "asom-2019": ("MPSC-ASO-Mains-2019-Paper-2", 48, "MPSC-ASO-Mains-2019-Paper-2-Final-Key"),
    "asom-2020": ("MPSC-ASO-Mains-2020-Paper-2", 40, "MPSC-ASO-Mains-2020-Paper-2-Final-Key"),
    "asom-2021": ("ASO-Mains-2021-Paper-2", 48, "MPSC-ASO-Mains-2021-Paper-2-Final-Key"),
    "asom-2022": ("MPSC-ASO-Mains-2022-Paper-2", 48, "MPSC-ASO-Mains-2022-Paper-2-Final-Key"),
    # 2011-2018 Paper 2s live in their own folder: an absolute name wins in os.path.join.
    "psim-2018": (f"{MAINS_P2_OLD_DIR}/MPSC-PSI-Mains-2018-Paper-2", 40, f"{MAINS_P2_OLD_DIR}/MPSC-PSI-Mains-2018-Paper-2-Final-Key"),
    "stim-2018": (f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2018-Paper-2", 48, f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2018-Paper-2-Final-Key"),
    "asom-2018": (f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2018-Paper-2", 48, f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2018-Paper-2-Final-Key"),
    "psim-2017": (f"{MAINS_P2_OLD_DIR}/MPSC-PSI-Mains-2017-Paper-2", 40, f"{MAINS_P2_OLD_DIR}/MPSC-PSI-Mains-2017-Paper-2-Final-Key"),
    "stim-2017": (f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2017-Paper-2", 48, f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2017-Paper-2-Final-Key"),
    "asom-2017": (f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2017-Paper-2", 40, f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2017-Paper-2-Final-Key"),
    "psim-2016": (f"{MAINS_P2_OLD_DIR}/MPSC-PSI-Mains-2016-Paper-2", 40, f"{MAINS_P2_OLD_DIR}/MPSC-PSI-Mains-2016-Paper-2-Final-Key"),
    "stim-2016": (f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2016-Paper-2", 44, f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2016-Paper-2-Final-Key"),
    "asom-2016": (f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2016-Paper-2", 44, f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2016-Paper-2-Final-Key"),
    "stim-2015": (f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2015-Paper-2", 40, f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2015-Paper-2-Final-Key"),
    "asom-2015": (f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2015-Paper-2", 48, f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2015-Paper-2-First-Key"),
    "psim-2014": (f"{MAINS_P2_OLD_DIR}/MPSC-PSI-Mains-2014-Paper-2", 40, f"{MAINS_P2_OLD_DIR}/MPSC-PSI-Mains-2014-Paper-2-Final-Key"),
    "stim-2014": (f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2014-Paper-2", 48, f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2014-Paper-2-Final-Key"),
    "asom-2014": (f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2014-Paper-2", 40, f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2014-Paper-2-Final-Key"),
    "psim-2013": (f"{MAINS_P2_OLD_DIR}/MPSC-PSI-Mains-2013-Paper-2", 48, f"{MAINS_P2_OLD_DIR}/MPSC-PSI-Mains-2013-Paper-2-Final-Key"),
    "stim-2013": (f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2013-Paper-2", 40, f"{MAINS_P2_OLD_DIR}/MPSC-STI-Mains-2013-Paper-2-Final-Key"),
    "asom-2013": (f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2013-Paper-2", 48, f"{MAINS_P2_OLD_DIR}/MPSC-ASO-Mains-2013-Paper-2-Final-Key"),
    "gcm-p1-2018": (f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2018-Paper-1", 20, f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2018-Paper-1-Final-Key"),
    "gcm-p1-2019": (f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2019-Paper-1", 24, f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2019-Paper-1-Final-Key"),
    "gcm-p1-2021": (f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2021-Paper-1", 24, f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2021-Paper-1-Final-Key"),
    "gcm-p1-2022": (f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2022-Paper-1", 24, f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2022-Paper-1-Final-Key"),
    "gcm-p1-2023": (f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2023-Paper-1", 20, f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2023-Paper-1-Final-Key"),
    "gcm-p2-2023": (f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2023-Paper-2", 40, f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2023-Paper-2-Final-Key"),
    "gcm-p1-2024": (f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2024-Paper-1", 24, f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2024-Paper-1-Final-Key"),
    "gcm-p2-2024": (f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2024-Paper-2", 40, f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2024-Paper-2-Final-Key"),
    "gcm-p1-2025": (f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2025-Paper-1", 24, f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2025-Paper-1-Final-Key"),
    "gcm-p2-2025": (f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2025-Paper-2", 40, f"{MAINS_GROUP_C_DIR}/MPSC-Group-C-Mains-2025-Paper-2-Final-Key"),
}
IMAGE_ONLY_KEYS = {"2019-c", "ssp-2019", "asom-2017", "asom-2014", "gcm-p2-2024"}  # keytokens typed or patched by hand (gcm-p2-2024: Q96 set A printed below its row)
STRAY_DOT_KEYS = {"2016-aso", "stim-2014"}  # stim-2014 Q26 set D prints ".3"
# Pages photographed sideways: page number -> degrees CLOCKWISE to stand them
# up. Applied on render and on figure crops, so a figure box is always read
# off the upright page. ssp-csat-2024 pp.26-43 have their top to the left.
ROTATE = {"ssp-csat-2024": {n: 90 for n in range(26, 44)}}


def page_image(pid, n, dpi, clip=None):
    """Page n of a paper's booklet as an upright PIL image (clip = a box in 130-dpi upright pixels)."""
    from PIL import Image

    pix = doc_for(source(pid)[0])[n - 1].get_pixmap(dpi=dpi)
    im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    turn = ROTATE.get(pid, {}).get(n)
    if turn:
        im = im.rotate(-turn, expand=True)
    if clip:
        k = dpi / 130
        im = im.crop(tuple(round(v * k) for v in clip))
    return im


def source(pid):
    """(booklet doc path, booklet pages, key doc path, key pages) for a paper."""
    if pid in MAINS_2019_PAPERS:
        paper, n, key = MAINS_2019_PAPERS[pid]
        return os.path.join(MAINS_2019_DIR, paper + ".pdf"), (1, n), os.path.join(MAINS_2019_DIR, key + ".pdf"), (1, 2)
    if pid in MPSC_2026_PAPERS:
        paper, n, key = MPSC_2026_PAPERS[pid]
        return os.path.join(MPSC_2026_DIR, paper), (1, n), os.path.join(MPSC_2026_DIR, key), (1, 2)
    if pid in MPSC_2015_PAPERS:
        paper, n, key, *kp = MPSC_2015_PAPERS[pid]
        return os.path.join(MPSC_2015_DIR, paper), (1, n), os.path.join(MPSC_2015_DIR, key), (1, kp[0] if kp else 2)
    if pid in SSP_2023_PAPERS:
        kind, year, n = SSP_2023_PAPERS[pid]
        key = os.path.join(SSP_2023_DIR, f"key-{kind}-{year}.pdf")
        if pid in FINAL_KEY_2025:
            key = os.path.join(MPSC_2026_DIR, FINAL_KEY_2025[pid])
        return os.path.join(SSP_2023_DIR, f"paper-{kind}-{year}.pdf"), (1, n), key, (1, len(doc_for(key)))
    if pid in SSP_CSAT_PAPERS:
        file_year, n = SSP_CSAT_PAPERS[pid]
        key = os.path.join(SSP_CSAT_DIR, f"key-{pid[-4:]}.pdf")
        return os.path.join(SSP_CSAT_DIR, f"paper-{file_year}.pdf"), (1, n), key, (1, len(doc_for(key)))
    if pid in MERGED_PAPERS:
        pages, keypages = MERGED_PAPERS[pid]
        return MERGED_SRC, pages, MERGED_SRC, keypages
    if pid in SSP_PAPERS:
        return SSP_SRC, SSP_PAPERS[pid], os.path.join(SSP_KEY_DIR, pid[4:] + ".pdf"), (1, 2)
    pages, keypages = PAPERS[pid]
    return SRC, pages, SRC, keypages


_docs = {}


def doc_for(path):
    if path not in _docs:
        _docs[path] = fitz.open(path)
    return _docs[path]


def keys(only=None):
    os.makedirs(DATA, exist_ok=True)
    for pid in [*PAPERS, *SSP_PAPERS, *SSP_CSAT_PAPERS, *SSP_2023_PAPERS, *MERGED_PAPERS, *MPSC_2026_PAPERS, *MPSC_2015_PAPERS, *MAINS_2019_PAPERS]:
        if only and not pid.startswith(only):
            continue
        _, _, keypath, (k1, k2) = source(pid)
        doc = doc_for(keypath)
        if pid in IMAGE_ONLY_KEYS:
            print(f"{pid}: image-only key, skipped")
            continue
        lines = []
        numbered_by_position = False
        base = 1  # first question number on the page, for keys numbered by position
        for page_idx, n in enumerate(range(k1, k2 + 1)):
            page_lines = []
            # Group words into printed lines by y (the flat text stream's column
            # order differs between keys). The header prose is Devanagari in a
            # broken font and never looks like a key token, so keep only short
            # digit/# tokens.
            # A stray dot printed in a cell (2016-aso Q5 reads ".3") is not part
            # of the answer. Only for the keys named in STRAY_DOT_KEYS: elsewhere a
            # dot is real (CSAT grids print 2.5). Set balance (keys.ts) checks it.
            words = [
                (*w[:4], w[4].strip().strip(".") if pid in STRAY_DOT_KEYS else w[4].strip())
                for w in doc[n - 1].get_text("words")
            ]
            words = [
                w for w in words
                if w[4] and len(w[4]) <= 3 and all(c.isdigit() or c == "#" for c in w[4])
            ]
            words.sort(key=lambda w: (round(w[1]), w[0]))
            cur, cur_y = [], None
            for w in words:
                y = w[1]
                if cur_y is not None and abs(y - cur_y) > 4:
                    page_lines.append([t[4].strip() for t in sorted(cur, key=lambda t: t[0])])
                    cur = []
                if not cur:
                    cur_y = y
                cur.append(w)
            if cur:
                page_lines.append([t[4].strip() for t in sorted(cur, key=lambda t: t[0])])
            # Some keys (2021-c, several CSAT) print their question numbers
            # outside the text layer, leaving R lines of 8 answers: left column
            # base..base+R-1, right column the next R. Number them by position
            # ONLY in that exact shape - anything else is left for
            # parseKeyLines to refuse. set balance (keys.ts) then checks it.
            body = [l for l in page_lines if len(l) > 2]
            # CSAT page 2 from 2025 on (ssp-csat-2025 final, ssp-csat-2026): the
            # left column runs longer than the right, so a rows of 8 answers
            # (both columns) are followed by b rows of 4 (left only), then the
            # decision-making grid as 0/1 text, which graded.json holds instead.
            # Left = base..base+a+b-1, right = the next a.
            first4 = next((i for i, l in enumerate(body) if len(l) == 4), None)
            if first4 is not None and first4 > 0:
                head, rest = body[:first4], body[first4:]
                fours = [l for l in rest if len(l) == 4]
                grid = rest[len(fours):]
                if (
                    all(len(l) == 8 for l in head)
                    and rest[: len(fours)] == fours
                    and all(all(t in ("0", "1") for t in l) for l in grid)
                ):
                    a, b = len(head), len(fours)
                    page_lines = [
                        [str(base + i), *l[:4], str(base + a + b + i), *l[4:]] for i, l in enumerate(head)
                    ] + [[str(base + a + i), *l] for i, l in enumerate(fours)]
                    base += 2 * a + b
                    numbered_by_position = True
                    lines.extend(page_lines)
                    continue
            if body and all(len(l) == 8 for l in body):
                R = len(body)
                page_lines = [
                    [str(base + i), *l[:4], str(base + R + i), *l[4:]] for i, l in enumerate(body)
                ]
                base += 2 * R
                numbered_by_position = True
            lines.extend(page_lines)
        with open(os.path.join(DATA, f"{pid}.keytokens.json"), "w", encoding="utf-8") as f:
            json.dump({"paper": pid, "pages": [k1, k2], "numberedByPosition": numbered_by_position, "lines": lines}, f)
        print(f"{pid}: {len(lines)} lines")


def render(pid, dpi=130):
    path, (a, b), _, _ = source(pid)
    doc = doc_for(path)
    out = os.path.join(DATA, "pages", pid)
    os.makedirs(out, exist_ok=True)
    for n in range(a, b + 1):
        if n in ROTATE.get(pid, {}):
            page_image(pid, n, dpi).save(os.path.join(out, f"p{n:03d}.png"))
        else:
            doc[n - 1].get_pixmap(dpi=dpi).save(os.path.join(out, f"p{n:03d}.png"))
    print(f"{pid}: rendered pages {a}-{b} -> {out}")


def figures(pid, dpi=220):
    """Crop each figure at a higher dpi than the 130-dpi render its box was read on."""
    merged = json.load(open(os.path.join(DATA, f"{pid}.merged.json"), encoding="utf-8"))
    out = os.path.join(DATA, "figures", pid)
    os.makedirs(out, exist_ok=True)
    k = 72.0 / 130  # render pixels -> PDF points
    n = 0
    for q in merged["questions"]:
        fig = q.get("figure")
        if not fig:
            continue
        x0, y0, x1, y1 = fig["box"]
        clip = fitz.Rect(x0 * k, y0 * k, x1 * k, y1 * k)
        path = os.path.join(out, f"q{q['n']}.png")
        if fig["page"] in ROTATE.get(pid, {}):
            page_image(pid, fig["page"], dpi, clip=fig["box"]).save(path)
        else:
            doc_for(source(pid)[0])[fig["page"] - 1].get_pixmap(dpi=dpi, clip=clip).save(path)
        # watermark "none": looked at and judged clean; whitening would thin its faint lines.
        if pid in WATERMARKED and fig.get("watermark") != "none":
            print(f"  q{q['n']}: {dewatermark(path)} watermark pixel(s) whitened ({WATERMARKED[pid]})")
        n += 1
    print(f"{pid}: {n} figure(s) -> {out}")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "keys":
        keys(sys.argv[2] if len(sys.argv) > 2 else None)
    elif cmd == "figures":
        figures(sys.argv[2])
    elif cmd == "render":
        render(sys.argv[2])
    else:
        sys.exit(__doc__)
