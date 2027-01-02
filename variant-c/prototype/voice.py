"""story.json -> voice, timings (timing.json) and mix.wav. Usage: voice.py <work dir> <music file>"""
import json, re, sys, wave
from pathlib import Path
import numpy as np
HERE = Path(__file__).resolve().parent; ROOT = HERE.parent.parent
sys.path.insert(0, str(ROOT / "scripts/reel_animated")); sys.path.insert(0, str(ROOT / "scripts"))
import build_reel as B
B.CFG.update({"voice_speed": 1.0, "music_level_db": -4, "title_pause": 0})
work = Path(sys.argv[1]); work.mkdir(parents=True, exist_ok=True)
story = json.loads((HERE / "story.json").read_text())
SR, GAP, PAD, LEAD = B.SR, .16, .34, .12
def trim(x):
    e = np.abs(x).max(axis=1); i = np.flatnonzero(e > .012); return x[max(0, i[0] - 480): i[-1] + 2400]
flat = [l["say"] for b in story["beats"] for l in b["lines"]]
d = work / "tts"; d.mkdir(exist_ok=True)
cache = d / "lines.json"
if not cache.exists() or json.loads(cache.read_text()) != flat:
    B.tts_all(flat, d, 1.0); cache.write_text(json.dumps(flat))
t, k, scenes, voices, out = 0.0, 0, [], [], []
for bi, b in enumerate(story["beats"]):
    parts, lines, off = [], [], 0.0
    for li, l in enumerate(b["lines"]):
        x = trim(B.decode(d / f"voice-{k + 1:02d}.wav")); k += 1
        if li: parts.append(np.zeros((int(GAP * SR), 2), np.float32)); off += GAP
        lines.append({"t": round(t + LEAD + off, 3), "d": round(len(x) / SR, 3), "text": l.get("show", l["say"])}); parts.append(x); off += len(x) / SR
    y = np.concatenate(parts); p = d / f"beat-{bi}.wav"
    with wave.open(str(p), "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes())
    last = bi == len(story["beats"]) - 1; dur = LEAD + off + (2.4 if last else PAD)
    scenes.append({"start": round(t, 3), "dur": round(dur, 3), "voice_start": t + LEAD, "times": [x["t"] - t for x in lines], "first": 0, "step": 0}); voices.append(p); out.append({"id": b["id"], "start": round(t, 3), "dur": round(dur, 3), "lines": lines}); t += dur
total = round(t, 2); mus = Path(sys.argv[2]); tracks = json.loads((ROOT / "music/tracks.json").read_text())
B.build_audio(voices, scenes, [len(s["times"]) for s in scenes], total, 1.0, mus, tracks.get(mus.name, {}), work / "mix.wav")
(work / "timing.json").write_text(json.dumps({"total": total, "beats": out}, indent=1))
print(total, sum(len(f.split()) for f in flat), "words"); [print(b["id"], b["start"], [(l["t"], l["d"]) for l in b["lines"]]) for b in out]
