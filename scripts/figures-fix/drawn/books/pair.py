"""Before/after sheets for the book pictures: old | ours | both (old in red, ours in blue), 4 a sheet.
usage: pair.py <slice.json> <old dir> <out dir> [first [last]]   (numbers = the pictures' "i")"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageChops
HERE = os.environ.get("KIT_OUT") or os.path.dirname(os.path.abspath(__file__))
S, B, O = sys.argv[1:4]
lo = int(sys.argv[4]) if len(sys.argv) > 4 else 0
hi = int(sys.argv[5]) if len(sys.argv) > 5 else (lo if len(sys.argv) > 4 else 10**9)
os.makedirs(O, exist_ok=True)
X = [x for x in json.load(open(S, encoding="utf8")) if lo <= x["i"] <= hi and os.path.exists(f"{HERE}/b{x['i']}.png")]
fo = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 18)
W, H = 560, 400
def fit(im):
    k = min((W - 12) / im.width, (H - 30) / im.height); return im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))), Image.LANCZOS)
def flat(p):
    im = Image.open(p).convert("RGBA"); b = Image.new("RGBA", im.size, "white"); b.alpha_composite(im); return b.convert("RGB")
for s in range(0, len(X), 4):
    part = X[s:s + 4]
    im = Image.new("RGB", (W * 3, H * len(part)), (205, 210, 220)); d = ImageDraw.Draw(im)
    for r, x in enumerate(part):
        a, b = flat(f"{B}/{x['name']}"), flat(f"{HERE}/b{x['i']}.png")
        big = (a.width, round(b.height * a.width / b.width)); c = Image.new("RGB", (a.width, max(a.height, big[1])), "white"); e = c.copy()
        c.paste(a, (0, 0)); e.paste(b.resize(big, Image.LANCZOS), (0, 0))
        ga, gb = c.convert("L"), e.convert("L"); white = Image.new("L", ga.size, 255)
        mix = ImageChops.multiply(Image.merge("RGB", (white, ga, ga)), Image.merge("RGB", (gb, gb, white)))
        for k, v in enumerate((a, b, mix)): im.paste(fit(v), (k * W + 6, r * H + 26))
        d.text((8, r * H + 3), f"{x['i']}  old", fill=(150, 0, 0), font=fo); d.text((W + 8, r * H + 3), "ours", fill=(0, 90, 40), font=fo); d.text((2 * W + 8, r * H + 3), "red = old only, blue = ours only", fill=(40, 40, 40), font=fo)
    im.save(f"{O}/{part[0]['i']:04d}.png"); print(f"{O}/{part[0]['i']:04d}.png", [x["i"] for x in part])
missing = [x["i"] for x in json.load(open(S, encoding="utf8")) if lo <= x["i"] <= hi and not os.path.exists(f"{HERE}/b{x['i']}.png")]
if missing: print("not drawn yet:", missing)
