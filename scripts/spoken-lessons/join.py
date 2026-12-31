"""Step 3: join the clips into one MP3 per line, in the lesson's page folder.

  <parler python> scripts/spoken-lessons/join.py moment-of-inertia
"""
import glob, json, os, sys
import numpy as np
import soundfile as sf

OUT = f"generated-papers/spoken-lessons/{sys.argv[1]}"
lines = {}
for c in json.load(open(f"{OUT}/clips.json", encoding="utf-8")):
    lines.setdefault(c["key"].rsplit("_", 1)[0], []).append(c["key"])
gone = [k for ks in lines.values() for k in ks if not os.path.exists(f"{OUT}/parts/{k}.wav")]
if gone:
    sys.exit(f"not recorded yet: {', '.join(gone)}")
for f in glob.glob(f"{OUT}/page/audio/*.mp3"):
    if os.path.basename(f)[:-4] not in lines:
        os.remove(f)
seconds = {}
for key, parts in lines.items():
    out = []
    for n, k in enumerate(parts):
        x, rate = sf.read(f"{OUT}/parts/{k}.wav")
        x = x * (0.075 / np.sqrt(np.mean(x ** 2)))
        f = rate // 100
        x[:f] *= np.linspace(0, 1, f)
        x[-f:] *= np.linspace(1, 0, f)
        out += [np.zeros(int(rate * (.08 if n == 0 else .3))), x]
    x = np.clip(np.concatenate(out), -.98, .98)
    sf.write(f"{OUT}/page/audio/{key}.mp3", x, rate, format="MP3", subtype="MPEG_LAYER_III", compression_level=.6)
    seconds[key] = len(x) / rate
main = json.load(open(f"{OUT}/main.json", encoding="utf-8"))
size = sum(os.path.getsize(f) for f in glob.glob(f"{OUT}/page/audio/*.mp3")) / 1e6
print(f"{len(lines)} files, {size:.1f} MB, talking time {sum(seconds[k] for k in main) / 60:.1f} min (all replies {sum(seconds.values()) / 60:.1f})")
