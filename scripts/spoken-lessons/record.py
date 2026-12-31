"""Step 2: record the clips with Indic Parler-TTS (AI4Bharat, Apache 2.0), offline and free.

  <parler python> scripts/spoken-lessons/record.py moment-of-inertia [--batch=2]

Each clip is heard back by an English speech recogniser; one that comes out under PASS is recorded again, up to
ROUNDS times, and the best take is kept. Safe to stop and start again: finished clips are never redone.
The model file is mapped from disk, not loaded, because this machine cannot commit its 3.7 GB twice.
"""
import difflib, gc, glob, json, os, re, struct, sys, time, warnings
from math import gcd

os.environ.setdefault("HF_HUB_OFFLINE", "1")
warnings.filterwarnings("ignore")
sys.stdout.reconfigure(encoding="utf-8")
import numpy as np
import soundfile as sf
import torch
from parler_tts import ParlerTTSConfig, ParlerTTSForConditionalGeneration
from scipy.signal import resample_poly
from transformers import AutoTokenizer, GenerationConfig, Wav2Vec2ForCTC, Wav2Vec2Processor

MODEL, ASR = "ai4bharat/indic-parler-tts", "facebook/wav2vec2-base-960h"
PASS, ROUNDS, LOUDNESS = 0.88, 4, 0.075
slug = sys.argv[1]
batch = next((int(a.split("=")[1]) for a in sys.argv if a.startswith("--batch=")), 2)
OUT = f"generated-papers/spoken-lessons/{slug}"


def load():
    folder = glob.glob(os.path.expanduser("~/.cache/huggingface/hub/models--ai4bharat--indic-parler-tts/snapshots/*/"))[0]
    path = folder + "model.safetensors"
    with open(path, "rb") as f:
        n = struct.unpack("<Q", f.read(8))[0]
        head = json.loads(f.read(n))
    disk = np.memmap(path, dtype=np.uint8, mode="r")
    # Built at half size, then every weight is pointed at the full-precision file.
    m = ParlerTTSForConditionalGeneration._from_config(ParlerTTSConfig.from_pretrained(MODEL), torch_dtype=torch.bfloat16)
    missing = []
    for k, p in list(m.named_parameters(remove_duplicate=False)) + list(m.named_buffers()):
        h = head.get(k)
        if h and h["shape"] == list(p.shape) and h["dtype"] == "F32":
            a, b = h["data_offsets"]
            raw = disk[8 + n + a:8 + n + b]
            data = raw.view("<f4") if (8 + n + a) % 4 == 0 else np.frombuffer(raw.tobytes(), "<f4")
            p.data = torch.from_numpy(data.reshape(h["shape"]))
        else:
            missing.append(k)
            if p.is_floating_point():
                p.data = p.data.float()
    if missing != ["text_encoder.encoder.embed_tokens.weight"]:  # shared with text_encoder.shared
        raise RuntimeError(f"weights not found in the model file: {missing[:5]}")
    m.text_encoder.encoder.embed_tokens.weight = m.text_encoder.shared.weight
    m.config.torch_dtype = torch.float32
    m.generation_config = GenerationConfig.from_pretrained(MODEL)
    m._disk = disk
    gc.collect()
    return m.eval()


torch.set_num_threads(max(1, (os.cpu_count() or 4) - 2))
clips = json.load(open(f"{OUT}/clips.json", encoding="utf-8"))
scores = json.load(open(f"{OUT}/scores.json", encoding="utf-8"))
for k in [k for k in scores if not os.path.exists(f"{OUT}/parts/{k}.wav")]:
    del scores[k]
todo = lambda: sorted([c for c in clips if scores.get(c["key"], [0])[0] < PASS], key=lambda c: (c["voice"], len(c["text"])))
if not todo():
    print("nothing to record")
    sys.exit()

model = load()
words = AutoTokenizer.from_pretrained(MODEL, padding_side="left")
style = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path)
hear, ear = Wav2Vec2Processor.from_pretrained(ASR), Wav2Vec2ForCTC.from_pretrained(ASR)
RATE = model.config.sampling_rate


def speak(texts, voice, seed):
    torch.manual_seed(seed)
    how = f"{voice} speaks at a moderate pace with a clear, expressive voice, in a close-sounding recording with very clear audio and no background noise."
    d, p = style([how] * len(texts), return_tensors="pt"), words(texts, return_tensors="pt", padding=True)
    with torch.no_grad():
        o = model.generate(input_ids=d.input_ids, attention_mask=d.attention_mask, prompt_input_ids=p.input_ids,
                           prompt_attention_mask=p.attention_mask, return_dict_in_generate=True)
    return [o.sequences[i].float().numpy().reshape(-1)[:int(o.audios_length[i])].astype("float64") for i in range(len(texts))]


def heard(x):
    g = gcd(16000, RATE)
    i = hear(resample_poly(x, 16000 // g, RATE // g), sampling_rate=16000, return_tensors="pt")
    with torch.no_grad():
        return hear.batch_decode(ear(i.input_values).logits.argmax(-1))[0].lower()


def trim(x):
    e = np.sqrt(np.convolve(x ** 2, np.ones(RATE // 50) / (RATE // 50), "same"))
    k = np.where(e > 0.03 * e.max())[0]
    return x[max(0, k[0] - RATE // 25):k[-1] + RATE // 12]


letters = lambda t: re.sub(r"[^a-z]", "", t.lower())
start = time.time()
for r in range(ROUNDS):
    left = todo()
    print(f"round {r + 1}: {len(left)} clips", flush=True)
    i = 0
    while i < len(left):
        group = [c for c in left[i:i + batch] if c["voice"] == left[i]["voice"]]
        i += len(group)
        try:
            takes = speak([c["text"] for c in group], group[0]["voice"], 1000 * r + i)
        except RuntimeError as e:
            print("ERROR", str(e)[:160], "(try --batch=1)", flush=True)
            continue
        for c, x in zip(group, takes):
            if len(x) < RATE // 3:
                continue
            x = trim(x)
            said = heard(x) if c["check"] else ""
            score = difflib.SequenceMatcher(None, letters(said), letters(c["text"]), autojunk=False).ratio() if c["check"] else 1
            if score > scores.get(c["key"], [0])[0]:
                x = x * (LOUDNESS / np.sqrt(np.mean(x ** 2)))
                sf.write(f"{OUT}/parts/{c['key']}.wav", np.clip(x, -.98, .98), RATE, subtype="PCM_16")
                scores[c["key"]] = [score, said]
        json.dump(scores, open(f"{OUT}/scores.json", "w", encoding="utf-8"))
        print(f"{time.time() - start:.0f}s {i}/{len(left)}", [round(scores.get(c['key'], [0])[0], 2) for c in group], flush=True)
bad = todo()
for c in bad:
    print("LISTEN", c["key"], scores.get(c["key"]), "|", c["text"])
print("DONE", "all clips passed" if not bad else f"{len(bad)} to check by ear", flush=True)
