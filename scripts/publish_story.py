#!/usr/bin/env python3
"""
Publishes an animated story (variant C): one video, no carousel.

A story folder holds story.json, scenes.js, reel.mp4, reel-meta.json (variant-c/build.py)
and caption.txt (the routine). The folder must already be on GitHub (public repo).

Usage:
    python3 scripts/publish_story.py --pending
        -> the finished stories that are not on Instagram yet (ready ones and failed ones),
           the one to publish first on top. Prints "none" if there are none.
    python3 scripts/publish_story.py posts/<folder> --check      -> checks files and caption, no network
    python3 scripts/publish_story.py posts/<folder> --sha <commit> [--dry-run]
        -> publishes it, writes publication.json and log.json

The idea's ID, text and series come from story.json. It refuses to publish the same folder or
the same idea twice. Downloads and drafts are retried inside (scripts/media_host.py), the
publication never is.

Exit codes: 0 published / ok, 2 something to fix in the files, 3 API error (logged as "error").
"""
import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import log  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
RULES = json.loads((ROOT / "variant-c/variant.json").read_text(encoding="utf-8"))
MAX_FAILURES = 3
MAX_MB = 20   # jsDelivr limit


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def is_published(folder):
    f = folder / "publication.json"
    return f.exists() and bool(read(f).get("media_id"))


def failures(rel):
    return sum(1 for e in log.load() if e.get("folder") == rel and e["status"] == "error")


def closed_ids():
    return {e["id"] for e in log.load() if e["status"] in log.FINAL}


def pending():
    """finished stories not published yet: the failed ones first, then the oldest folder"""
    out, closed = [], closed_ids()
    for f in sorted((ROOT / "posts").glob("*/story.json")):
        folder, rel = f.parent, f.parent.relative_to(ROOT).as_posix()
        st = read(f)
        if is_published(folder) or str(st.get("id")) in closed or not (folder / "reel.mp4").exists() or not (folder / "caption.txt").exists():
            continue
        out.append((rel, str(st.get("id")), failures(rel), st["title"]))
    return sorted(out, key=lambda p: (p[2] == 0, p[0]))


def check(folder):
    """the problems of a story folder, in words; nothing is changed"""
    bad = [f"{n} is missing" for n in ("story.json", "scenes.js", "reel.mp4", "reel-meta.json", "caption.txt") if not (folder / n).exists()]
    if bad:
        return bad
    st, meta, cap = read(folder / "story.json"), read(folder / "reel-meta.json"), (folder / "caption.txt").read_text(encoding="utf-8").strip()
    bad += [f'story.json: "{k}" is missing' for k in ("id", "idea", "series") if not st.get(k)]
    lo, hi = RULES["reel"]["min_seconds"], RULES["reel"]["target_seconds"]
    if not lo - 1 <= float(meta.get("duration", 0)) <= hi + 1:
        bad.append(f"the video lasts {meta.get('duration')}s (allowed {lo} to {hi})")
    mb = (folder / "reel.mp4").stat().st_size / 1024 / 1024
    if mb > MAX_MB:
        bad.append(f"reel.mp4 is {mb:.1f} MB (max {MAX_MB})")
    if meta.get("source") != source(folder):
        bad.append("story.json or scenes.js changed after the video was made: run variant-c/build.py again")
    first, tags = cap.split("\n")[0], re.findall(r"#\w+", cap)
    if len(first) > 125:
        bad.append(f"caption: the first line has {len(first)} characters (max 125)")
    if len(cap) > 1100:
        bad.append(f"caption: {len(cap)} characters (max 1100)")
    if "\nSources:" not in cap:
        bad.append('caption: the "Sources:" line is missing')
    if not 3 <= len(tags) <= 5:
        bad.append(f"caption: {len(tags)} hashtags (3 to 5)")
    body = cap.split("\nSources:")[0].strip()
    if body.endswith("?"):
        bad.append("caption: the ending line is a question")
    bad += [f'caption: phrase not allowed: "{w}"' for w in RULES["reel"]["banned_phrases"] if re.search(rf"(?<![a-z]){re.escape(w)}(?![a-z])", body.lower())]
    return bad


def source(folder):
    """fingerprint of what is heard and seen: the spoken beats and scenes.js"""
    import hashlib
    beats = json.dumps(read(folder / "story.json").get("beats"), ensure_ascii=False, sort_keys=True)
    return hashlib.sha1(beats.encode() + (folder / "scenes.js").read_bytes()).hexdigest()[:12]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("folder", nargs="?")
    ap.add_argument("--pending", action="store_true")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--sha", help="commit that contains the video and the caption, already on GitHub")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    if a.pending:
        rows = pending()
        for rel, i, n, title in rows:
            state = "READY" if not n else f"RETRY (failed {n} of {MAX_FAILURES})" if n < MAX_FAILURES else f"GIVE UP (failed {n} times)"
            print(f"{state} | {rel} | ID {i} | {title}")
        if not rows:
            print("none")
        return 0
    if not a.folder or not (a.check or a.sha):
        ap.error("give a folder, with --check or --sha")
    folder = Path(a.folder).resolve()
    rel = folder.relative_to(ROOT).as_posix()
    if is_published(folder):
        print("ERROR: this story was already published (publication.json). Not publishing twice.")
        return 2
    bad = check(folder)
    if bad:
        print("TO FIX\n- " + "\n- ".join(bad))
        return 2
    st = read(folder / "story.json")
    info = (str(st["id"]), st["idea"])
    if info[0] in closed_ids():
        print(f"ERROR: idea {info[0]} is already published or skipped in log.json. Not publishing twice.")
        return 2
    if a.check:
        print("OK: files and caption are fine")
        return 0

    from publish import CONFIG, USER, call
    import media_host
    from publish_reel import create_video_container
    caption = (folder / "caption.txt").read_text(encoding="utf-8").strip()
    params = {"media_type": "REELS", "caption": caption, "share_to_feed": "true", "thumb_offset": str(int(st.get("cover_second", 1) * 1000))}
    if a.dry_run:
        url = media_host.url_for(media_host.hosts_for("video", CONFIG)[0], CONFIG["github_repo"], a.sha, f"{rel}/reel.mp4")
        status, detail = media_host.probe(url, "video")
        print(f"Video: {url}  [{status}: {detail}]\n\n[dry-run] Caption:\n{caption}\n\n[dry-run] ID {info[0]}, series {st['series']}. "
              f"Planned calls: 1 x POST {USER}/media (REELS, draft, retried), 1 x POST {USER}/media_publish (never retried)")
        return 0
    try:
        container, url, attempts = create_video_container(f"{rel}/reel.mp4", params, a.sha)
        media_id = call("POST", f"{USER}/media_publish", {"creation_id": container})["id"]   # the only public step: never retried
    except Exception as e:  # noqa: BLE001
        print("API ERROR:", e)
        log.add(*info, "error", rel, st["series"], reason=str(e)[:300], variant="C")
        return 3
    try:
        permalink = call("GET", media_id, {"fields": "permalink"}).get("permalink", "")
    except Exception:  # noqa: BLE001  (it is public already: the link is a detail)
        permalink = ""
    (folder / "publication.json").write_text(json.dumps({"media_id": media_id, "permalink": permalink, "video": url, "sha": a.sha, "attempts": attempts},
                                                        ensure_ascii=False, indent=2), encoding="utf-8")
    log.add(*info, "published", rel, st["series"], media_id=media_id, permalink=permalink, variant="C")
    print(f"PUBLISHED: {permalink or media_id}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
