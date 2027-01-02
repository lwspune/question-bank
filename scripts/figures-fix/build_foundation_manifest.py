"""Write the three Foundation batch manifests (one per subject) from the redraw
verdicts and the settled answer corrections (foundation_answers.py).

    python scripts/figures-fix/build_foundation_manifest.py <folder with slice-N.json, verdicts-N.json, all.json>
"""
import json, sys, os, re
from foundation_answers import C

D = sys.argv[1]; H = os.path.dirname(os.path.abspath(__file__))
rows, figs, subj = {}, {}, {}
for n in range(1, 10):
    for q in json.load(open(f"{D}/slice-{n}.json", encoding="utf8")): subj[q["id"]] = q["ref"].split("_")[1]
    for v in json.load(open(f"{D}/verdicts-{n}.json", encoding="utf8")):
        key = v["name"][:-4]
        figs[key] = {k: x for k, x in dict(file="drawn/fnd/" + v["name"], kind=v["kind"], drawnWith="Claude Sonnet, SVG", complicated=v["complicated"], differs=v["differs"]).items() if x}
        r = rows.setdefault(v["id"], {"id": v["id"]})
        if v["slot"] == "stem": r.update(figure=key, clearFigure=True)
        else: r.setdefault("options", {})[v["slot"]] = key; r["replaceOptionFigures"] = True
LIVE = {q["id"][:8]: q for q in json.load(open(f"{D}/../fq_all.json", encoding="utf8"))}
full = {k: q["id"] for k, q in LIVE.items()}


def ours(i8):
    """Our own picture description: the paragraph in round brackets."""
    ps = [p for p in LIVE[i8]["text"].split("\n\n") if re.match(r"\((The |In the |Four )", p) and p.endswith(")")]
    assert len(ps) == 1, (i8, ps)
    return ps


subj.setdefault(full["f0e43cd5"], "Biology")
for i8, c in C.items():
    r = rows.setdefault(full[i8], {"id": full[i8]})
    for k in ("answer", "solution", "optionText"):
        if c.get(k): r[k] = c[k]
    if c.get("strip"): r["stripText"] = [{"remove": s} for s in (ours(i8) if c["strip"] == "brackets" else c["strip"])]
for s in ("Biology", "Chemistry", "Physics"):
    rs = [r for r in rows.values() if subj[r["id"]] == s]
    used = {k for r in rs for k in [r.get("figure"), *r.get("options", {}).values()] if k}
    m = dict(batch=f"foundation-{s.lower()}", figures={k: f for k, f in figs.items() if k in used}, rows=rs)
    json.dump(m, open(f"{H}/manifest/foundation-{s.lower()}.json", "w", encoding="utf8", newline="\n"), ensure_ascii=False, indent=1)
    print(s, len(rs), "questions", len(m["figures"]), "pictures", sum("answer" in r for r in rs), "answers", sum("solution" in r for r in rs), "solutions")
