#!/usr/bin/env python3
"""
Variant C: turns a story (story.json + scenes.js) into the animated reel.

    python3 variant-c/build.py posts/<folder> --check     # text rules, voice, timings, motion check, frames (fast, no video)
    python3 variant-c/build.py posts/<folder> --at 12.3 12.5 12.7 [--crop 900:900:90:240]   # close-ups of these seconds
    python3 variant-c/build.py posts/<folder>             # everything, then reel.mp4 and reel-meta.json

Work folder: .reel-build/<folder>/ (timing.json, mix.wav, sheets/*.jpg). The voice is made again only when the lines change.
Exit codes: 0 ok, 2 something to fix in story.json or scenes.js, 3 technical problem.
"""
import argparse, hashlib, json, re, shutil, subprocess, sys, wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path[:0] = [str(ROOT / "scripts/reel_animated"), str(ROOT / "scripts")]
import build_reel as B  # noqa: E402
from publish_story import source  # noqa: E402

CONF = json.loads((HERE / "variant.json").read_text(encoding="utf-8"))
RULES = CONF["story"]
B.CFG.update(CONF["reel"])
SR, GAP, PAD, LEAD, TAIL = B.SR, .16, .34, .12, 2.4


class Fix(Exception):
    """a problem the writer can fix in story.json or scenes.js"""


# ── text rules ───────────────────────────────────────────────────────
def check_story(st):
    bad, R = [], RULES
    for k in R["required"]:
        if not st.get(k):
            bad.append(f'"{k}" is missing')
    beats = st.get("beats") or []
    if not R["beats"][0] <= len(beats) <= R["beats"][1]:
        bad.append(f'{len(beats)} beats: write {R["beats"][0]} to {R["beats"][1]}')
    ids = [b.get("id") for b in beats]
    if len(set(ids)) != len(ids) or not all(ids):
        bad.append("every beat needs its own id")
    lines = [l for b in beats for l in b.get("lines", [])]
    if not all(b.get("lines") for b in beats) or not all(l.get("say") for l in lines):
        bad.append('every beat needs "lines", and every line "say"')
        raise Fix("\n- ".join(["story.json:"] + bad))
    n = sum(len(l["say"].split()) for l in lines)
    if not R["words"][0] <= n <= R["words"][1]:
        bad.append(f'{n} spoken words: stay between {R["words"][0]} and {R["words"][1]}')
    hook = " ".join(l["say"] for l in beats[0]["lines"])
    if len(hook.split()) > R["hook_words"]:
        bad.append(f'the hook has {len(hook.split())} words (max {R["hook_words"]})')
    for l in lines:
        for s in re.split(r"(?<=[.!?])\s+", l["say"]):
            if len(s.split()) > R["sentence_words"]:
                bad.append(f'sentence over {R["sentence_words"]} words: "{s}"')
        if re.search(r"\d|[°%€$&#@/]", l["say"]):
            bad.append(f'"say" must be written as it is spoken (no digits or symbols): "{l["say"]}"')
        show = l.get("show", l["say"])
        if len(show.replace("*", "")) > R["caption_chars"]:
            bad.append(f'on-screen line over {R["caption_chars"]} characters, split it: "{show}"')
        if show.count("*") % 2:
            bad.append(f'unpaired * in "{show}"')
    if lines[-1]["say"].strip().endswith("?"):
        bad.append("the last line must be an open thought, not a question")
    text = " ".join([l["say"] + " " + l.get("show", "") for l in lines]).lower()
    for w in CONF["reel"]["banned_phrases"]:
        if re.search(rf"(?<![a-z]){re.escape(w)}(?![a-z])", text):
            bad.append(f'phrase not allowed: "{w}"')
    marked = sum(l.get("show", "").count("*") // 2 for l in lines)
    if not marked:
        bad.append("mark at least one key phrase with *asterisks* in \"show\"")
    if bad:
        raise Fix("\n- ".join(["story.json:"] + bad))
    return lines, n


# ── voice, timings, audio ────────────────────────────────────────────
def trim(x):
    i = np.flatnonzero(np.abs(x).max(axis=1) > .012)
    return x[max(0, i[0] - 480): i[-1] + 2400]


def voice(st, lines, work, music_name=None):
    d = work / "tts"
    d.mkdir(parents=True, exist_ok=True)

    def one(say):
        p = d / (hashlib.sha1(say.encode()).hexdigest()[:12] + ".wav")
        if not p.exists():
            sub = d / ("_" + p.stem)
            sub.mkdir(exist_ok=True)
            shutil.move(str(B.tts_all([say], sub, float(B.CFG["voice_speed"]))[0]), p)
            shutil.rmtree(sub, ignore_errors=True)
        return p
    with ThreadPoolExecutor(3) as ex:
        wavs = list(ex.map(one, [l["say"] for l in lines]))
    t, k, scenes, voices, out = 0.0, 0, [], [], []
    for bi, b in enumerate(st["beats"]):
        parts, ls, off = [], [], 0.0
        for li, l in enumerate(b["lines"]):
            x = trim(B.decode(wavs[k]))
            k += 1
            gap = float(l.get("pause", GAP)) if li else 0.0
            if gap:
                parts.append(np.zeros((int(gap * SR), 2), np.float32))
                off += gap
            ls.append({"t": round(t + LEAD + off, 3), "d": round(len(x) / SR, 3), "text": l.get("show", l["say"])})
            parts.append(x)
            off += len(x) / SR
        p = d / f"beat-{bi}.wav"
        with wave.open(str(p), "wb") as w:
            w.setnchannels(2), w.setsampwidth(2), w.setframerate(SR)
            w.writeframes((np.clip(np.concatenate(parts), -1, 1) * 32767).astype("<i2").tobytes())
        dur = LEAD + off + float(b.get("hold", TAIL if bi == len(st["beats"]) - 1 else PAD))
        scenes.append({"start": round(t, 3), "dur": round(dur, 3), "voice_start": t + LEAD, "times": [x["t"] - t for x in ls], "first": 0, "step": 0})
        voices.append(p)
        out.append({"id": b["id"], "start": round(t, 3), "dur": round(dur, 3), "lines": ls})
        t += dur
    total = round(t, 2)
    lo, hi = B.CFG["min_seconds"], B.CFG["target_seconds"]
    if not lo <= total <= hi:
        raise Fix(f"the reel lasts {total:.1f}s, it must stay between {lo} and {hi}: {'shorten' if total > hi else 'add to'} the lines")
    (work / "timing.json").write_text(json.dumps({"total": total, "beats": out}, indent=1))
    # the track is picked once per story and kept while working on it
    pick = work / "music.txt"
    tracks = json.loads((ROOT / "music/tracks.json").read_text(encoding="utf-8"))
    if music_name:
        pick.write_text(music_name)
    if not pick.exists():
        m, _ = B.pick_music()
        pick.write_text(m.name if m else "")
    name = pick.read_text()
    mus = ROOT / B.CFG["music_dir"] / name if name else None
    B.build_audio(voices, scenes, [len(s["times"]) for s in scenes], total, 1.0, mus, tracks.get(name, {}), work / "mix.wav")
    return {"total": total, "beats": out}, name, tracks.get(name, {})


# ── project, checks, frames ──────────────────────────────────────────
def project(folder, work, tm):
    html = (HERE / "index.html").read_text(encoding="utf-8").replace("{{DURATION}}", f"{tm['total']:.2f}").replace("{{TIMING}}", json.dumps(tm, ensure_ascii=False))
    (work / "index.html").write_text(html, encoding="utf-8")
    for f in (*(HERE / f"{n}.js" for n in ("kit", "rig", "sets", "stage")), folder / "scenes.js", ROOT / "variant-b/reel/vendor/gsap.min.js"):
        shutil.copy(f, work)
    shutil.copytree(ROOT / "variant-b/fonts", work / "fonts", dirs_exist_ok=True)
    if not (work / "grain.png").exists():
        from PIL import Image
        n = np.random.default_rng(3).integers(0, 255, (960, 540), dtype=np.uint8)
        a = np.zeros((960, 540, 4), np.uint8)
        a[..., :3], a[..., 3] = (64, 46, 30), n
        Image.fromarray(a).resize((1080, 1920)).save(work / "grain.png")
    (work / "meta.json").write_text('{"id":"reel","name":"reel"}')
    (work / "hyperframes.json").write_text(json.dumps({"$schema": "https://hyperframes.heygen.com/schema/hyperframes.json",
        "paths": {"blocks": "compositions", "components": "compositions/components", "assets": "assets"}}))


def browser(work, job):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--no-sandbox", "--allow-file-access-from-files"])
        pg = b.new_page(viewport={"width": 1080, "height": 1920})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(f"file://{work}/index.html")
        try:
            pg.wait_for_function("window.__READY===true", timeout=15000)
        except Exception:  # noqa: BLE001
            raise Fix("scenes.js does not run: " + "; ".join(errs or ["the page never became ready"])) from None
        if errs:
            raise Fix("scenes.js: " + "; ".join(errs))
        try:
            return job(pg)
        finally:
            b.close()


CHECK = (HERE / "check.js")


def motion(work):
    """jerks, hands that miss their target, captions that are too tall"""
    r = browser(work, lambda pg: pg.evaluate(CHECK.read_text(encoding="utf-8")))
    return r


def shots(work, times, out, cols=6, crop=None, width=330):
    """contact sheet of these seconds; 3 browsers side by side"""
    d = work / ("_" + out.stem)
    shutil.rmtree(d, ignore_errors=True)
    d.mkdir(parents=True)

    def part(k):
        def job(pg):
            for i, t in list(enumerate(times))[k::3]:
                pg.evaluate("t=>{window.__timelines.main.seek(t)}", t)
                pg.screenshot(path=str(d / f"{i:03d}.png"))
        browser(work, job)
    with ThreadPoolExecutor(3) as ex:
        list(ex.map(part, range(min(3, len(times)))))
    out.parent.mkdir(exist_ok=True)
    vf = (f"crop={crop}," if crop else "") + f"scale={width}:-1,tile={cols}x{-(-len(times) // cols)}:padding=4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(d / "%03d.png"), "-vf", vf, "-frames:v", "1", str(out)], check=True)
    shutil.rmtree(d, ignore_errors=True)
    return out


def encode(work, tm, folder):
    chrome = B.find_chrome()
    raw = work / "raw.mp4"
    raw.unlink(missing_ok=True)
    B.render(work, raw, chrome)
    c, final = B.CFG, folder / "reel.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-i", str(work / "mix.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "medium",
                    "-crf", "21", "-maxrate", c["max_rate"], "-bufsize", "5M", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", str(final)], check=True)
    pr = B.probe(final)
    dur, mb = float(pr["format"]["duration"]), int(pr["format"]["size"]) / 1024 / 1024
    v = next(s for s in pr["streams"] if s.get("width"))
    if abs(dur - tm["total"]) > .5 or mb > c["max_mb"] or (v["width"], v["height"]) != (1080, 1920):
        raise B.TechError(f"unexpected video: {dur:.1f}s, {mb:.1f} MB, {v['width']}x{v['height']}")
    return dur, mb


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("folder")
    ap.add_argument("--check", action="store_true", help="no video: text rules, voice, motion check, frames")
    ap.add_argument("--at", nargs="+", type=float, help="close-ups of these seconds, after an edit of scenes.js")
    ap.add_argument("--crop", help="w:h:x:y of the close-ups, on a 1080x1920 frame")
    ap.add_argument("--music", help="file name in music/ (default: the rotation picks)")
    a = ap.parse_args()
    folder = Path(a.folder).resolve()
    work = ROOT / ".reel-build" / folder.name
    work.mkdir(parents=True, exist_ok=True)
    try:
        for f in ("story.json", "scenes.js"):
            if not (folder / f).exists():
                raise Fix(f"{f} is missing in {folder.name}")
        try:
            st = json.loads((folder / "story.json").read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            raise Fix(f"story.json is not valid JSON: {e}") from None
        lines, n = check_story(st)
        tm, music, mmeta = voice(st, lines, work, a.music)
        project(folder, work, tm)
        if a.at:
            print("Close-ups:", shots(work, a.at, work / "sheets/close.jpg", crop=a.crop))
            return 0
        print(f"{tm['total']}s, {n} words, music: {music or 'none'}")
        for b in tm["beats"]:
            print(f"  {b['id']:<12} from {b['start']:6.2f}  lines at " + ", ".join(f"{l['t']:.2f} ({l['d']:.1f}s)" for l in b["lines"]))
        m = motion(work)
        for w in m["warnings"]:
            print("  look at:", w)
        ts = [round(x, 2) for x in np.arange(.05, tm["total"] - .05, tm["total"] / 72)]
        for i in range(3):
            print("Frames:", shots(work, ts[i * 24:(i + 1) * 24], work / f"sheets/sheet-{i + 1}.jpg", cols=8, width=245),
                  f"(from {ts[i * 24]}s, one every {tm['total'] / 72:.2f}s, left to right)")
        if m["errors"]:
            raise Fix("\n- ".join(["animation:"] + m["errors"]))
        if a.check:
            return 0
        dur, mb = encode(work, tm, folder)
        meta = {"duration": round(dur, 2), "size_mb": round(mb, 2), "voice": B.CFG["voice"], "voice_speed": B.CFG["voice_speed"],
                "music": {"file": music or None, **mmeta}, "variant": "C", "title": st["title"], "plan": {k: st[k] for k in RULES["required"] if k not in ("beats", "sources", "title", "id", "idea", "series")}, "source": source(folder),
                "beats": [{"id": b["id"], "start": b["start"], "dur": b["dur"]} for b in tm["beats"]]}
        (folder / "reel-meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"DONE: {folder.name}/reel.mp4  {dur:.1f}s  {mb:.1f} MB")
        return 0
    except (Fix, B.ContentError) as e:
        print("TO FIX - " + str(e))
        return 2
    except (B.TechError, subprocess.CalledProcessError) as e:
        print("TECHNICAL ERROR - " + str(e))
        return 3


if __name__ == "__main__":
    sys.exit(main())
