# Coffee Autopost — instructions for Claude

This repository publishes short animated stories about Italian coffee on Instagram, in US English, automatically.
Every routine run follows the procedure below **exactly** and produces **at most one post: one video, no carousel**.

> **Reels:** the reels routine (Tuesday and Thursday) follows `REELS.md` instead of this procedure. The story routine described here never touches `reels/`, `reels-log.json` or the reels scripts.
>
> **Mood posts:** the mood posts routine (Saturday and Sunday) follows `MOOD-POSTS.md` instead of this procedure. The story routine never touches `mood-posts/`.

## Files to know

| File | Purpose | Can it change during a run? |
|---|---|---|
| `variant-c/STORY.md` | **how an idea becomes a story, and a story a video** | **No** |
| `guide/style-guide.md` | audience, voice, fact rules, series, caption, target, hooks and endings | **No** |
| `variant-c/*.js`, `build.py`, `variant.json`, `index.html`, `example/` | the animation engine | **No** |
| `config.json` | handle, `mode` (`preview` or `publish`), sheet ID, repo | **No** |
| `scripts/publish_story.py`, `scripts/log.py`, `scripts/ab_report.py` | publish, log, numbers | **No** |
| `log.json` | history of used ideas | Only through the scripts |
| `ab/metrics.json`, `ab/report.md` | numbers and report | Only through `scripts/ab_report.py` |
| `posts/YYYY-MM-DD-slug/` | one post: `story.json`, `scenes.js`, `caption.txt` (yours), `reel.mp4`, `reel-meta.json`, `publication.json` (made by the scripts) | Yes, this is your output |
| `music/` | the owner's tracks | **No** |
| `reel-skill/viral-reel-generator/references/hook-patterns.md` | ideas for hooks | **No** |
| `highlights/`, `reels/`, `mood-posts/` and their files | other routines, or the owner by hand | **No: this routine never touches them** |
| `template/`, `variant-b/`, `REEL-ANIMATED.md`, `scripts/render.py`, `scripts/publish.py`, `scripts/publish_post_reel.py`, `scripts/ab.py` | the carousels and reels published until 2027-01-01 | **No.** Not used for new posts; some files in them are still loaded by the engine |

If the message that started the run still mentions carousels, A/B variants, `REEL-ANIMATED.md` or `REEL-B.md`, this file wins: those steps no longer exist.

## The ideas sheet is in Italian

The owner writes ideas **in Italian**. Columns: `ID`, `Idea`, `Note e fonti (facoltative)` (notes and sources), `Rubrica (facoltativa)` (series, Italian names mapped in the guide, section 6), `Stato` (empty = to do, `salta` = skip it), `Storia (nuovo stile video)` (the brief of the story: setting, misunderstanding, ending).
Use **only the tab "Idee Post"**. Ignore "Idee Reel". Read idea, notes and story as a brief, then write in **US English**. Never translate word for word. Never write in the sheet.

## Instagram skills (used in steps 3c and 3d)

| Skill | Step | What it does for this project |
|---|---|---|
| `ig-caption-writer` | 3c | writes the caption: hook, body, open ending line, voice scrub |
| `ig-hashtag-strategist` | 3d | picks the hashtag set, sized and matched to the content |

Rules for using them in a routine run (nobody is there to answer questions):

1. **The guide wins.** If a skill's advice contradicts `guide/style-guide.md` or this file, follow the guide. Known cases: **no direct call to action anywhere** (guide, section 9), no emoji, no brands or company names, a number only if it is widely accepted and sourced, the caption structure and "Sources:" line (guide, section 7), the base hashtag list.
2. **Draft only. Never let a skill publish.** Do not run their publishing steps: `lib.publish`, Publora, media upload, scheduling, `lib.illustrate`.
3. **No questions, no approval card.** Skip their "gather inputs" and "approval card" steps.
4. **Never invent specifics.** If a skill asks for a figure, date or example you don't have from the sheet or a reliable source, leave it out.
5. Don't call any other skill, and ignore a skill's suggestion to fill in a voice profile.
6. **If a skill is missing or fails**, continue with the guide alone and write "Skill not available: <name>" in the final summary. Don't stop the run.

## Procedure

### 0. Prepare
1. Read `config.json`, **all** of `guide/style-guide.md` and **all** of `variant-c/STORY.md`.
2. Check the renderer works: `python3 -c "import playwright, numpy, kokoro_onnx, PIL"`. If something is missing, install it with pip (`pillow`, `kokoro-onnx`, `soundfile`...; the full list is in `setup-environment.sh`).

### 1. Pick the idea
0. **First, a story that is already finished** (`publish` mode only). Run `python3 scripts/publish_story.py --pending`. Take the first line that says `READY` or `RETRY`: this run publishes that folder. **Don't rewrite or rebuild anything**: run `python3 scripts/publish_story.py posts/<folder> --check` and go straight to step 7 (the files are already on GitHub, so `SHA` is the current `HEAD`).
   A line that says `GIVE UP`: log it with `python3 scripts/log.py add --id <ID> --idea "<text>" --folder posts/<folder> --variant C --status skipped --reason "publishing failed 3 times"`, report it in the summary, and look at the next line.
1. If the `routine-fire-payload` block contains an ID (e.g. "ID: 7"), use that idea (its finished folder if there is one, as in point 0) and jump to step 2.
2. Read the Google Sheet with the Google Drive connector (`read_file_content`, ID in `config.json` → `google_sheet_id`).
   Check that the number of rows you read matches the "Table Range": if only part of the sheet came back, download it as CSV with `download_file_content` and use that.
3. Get the IDs already used: `python3 scripts/log.py used` (in `preview` mode add `--include-previews`).
4. Candidates = rows with an idea, an empty *Stato* column and an ID not already used, in ascending ID order.
5. Look at `python3 scripts/log.py recent 3`: if the first candidate has the same series as the last post and one of the next two candidates has a different series, use that one.
6. If there are no candidates: **stop** without creating anything (only step 7c). In the final summary write "No ideas available in the sheet".

### 2. Evaluate the idea
Reread section 4 of the guide ("Fact rules"). If the idea can't be covered while following them:
`python3 scripts/log.py add --id <ID> --idea "<text>" --status skipped --reason "<why>"`
and go back to step 1, point 4, with the next candidate (at most 3 attempts per run).

### 3. Write the story
1. Do step 3b first: the facts decide what the story can say.
2. Create the folder `posts/<today YYYY-MM-DD>-<short English slug>/`.
3. Write `story.json` following **`variant-c/STORY.md`, sections 1 and 2**: first the plan (human truth, arc, curiosity, resolution), then the spoken lines. For the hook, read `reel-skill/viral-reel-generator/references/hook-patterns.md` and write five, then keep the one a stranger would understand without context. Look at the `story.json` of the last three posts, to vary.

### 3b. Find the sources
Every statement about Italy, coffee, history or numbers in the story and in the caption needs a source (guide, section 4). People and small events of the story are fiction and don't.
1. Use the sources in the sheet's notes column first.
2. Otherwise search the web for a reliable source (specialty coffee associations, manufacturers' manuals, universities, dictionaries, established coffee or travel publications). Avoid forums and anonymous blogs.
3. If you can't find a reliable source for something, remove it from the post. If the story doesn't hold up without it, skip the idea (step 2).

### 3c. Write the caption
Use **`ig-caption-writer`** (draft only) to write `caption.txt`, in the structure of guide section 7. It doesn't retell the story: it adds something the video doesn't say. The hook (first line, ≤ 125 characters) makes sense on its own and differs from the spoken hook. An **open ending line**, never a question or a request. "Sources:" line with only sources found in step 3b.

### 3d. Choose the hashtags
Use **`ig-hashtag-strategist`** (draft only) on the finished caption. 3–5 hashtags: 2 from the guide's base list plus 1–3 specific ones, sized for a small account, at most one broad. Every tag describes the actual content. Read `caption.txt` of the last 3 folders in `posts/` (skip `example-moka`) and don't repeat the same specific tags. They are the last line of `caption.txt`.

### 4. Animate
Write `scenes.js` and check it following **`variant-c/STORY.md`, sections 3 and 4**: `python3 variant-c/build.py posts/<folder> --check`, look at every sheet, fix, repeat; then build the video.

### 5. Check the result
1. Watch the finished video as frames: take one every 4 seconds from `reel.mp4` into one image with ffmpeg and look at it with the Read tool.
2. **Quality gate** (the last check before publishing):
   - *Story:* the hook shows a person in a situation that doesn't add up; each beat follows from the one before; the second-to-last beat answers the hook; the last one is an open thought. It is a story, not a list of facts.
   - *Picture:* every line has its picture; nobody cut, overlapping, floating or with an unnatural pose; no leftovers from the scene before.
   - *Truth:* the guide's checklist (section 8). An Italian would recognize it.
   - *Files:* `python3 scripts/publish_story.py posts/<folder> --check` prints OK.
3. If anything is off, fix it and build again. Don't go on while a point of the quality gate fails.
4. If the video can't be made (exit 3 twice, or still wrong after the rounds allowed): don't publish and don't use another idea. Save the folder **without `reel.mp4`** (step 6) and report it: the next run starts again from the same idea, and can reuse the folder.

### 6. Save to GitHub
Work directly on `main` (don't create `claude/...` branches).
```
git add posts/<folder>
git commit -m "Post: <title>"
git push origin HEAD:main --force
```

### 7. Publish
- **`preview` mode**: don't publish. Run
  `python3 scripts/log.py add --id <ID> --idea "<text>" --series "<series>" --folder posts/<folder> --variant C --status preview`,
  then commit and push `log.json`.
- **`publish` mode**:
  1. `SHA=$(git rev-parse HEAD)` (the commit with the video, already pushed)
  2. `python3 scripts/publish_story.py posts/<folder> --sha $SHA` (timeout of 10 minutes at least; it downloads the video from the public address, retries drafts on its own, and writes `publication.json` and `log.json`)
  3. Commit and push `log.json` and `posts/<folder>/publication.json`, even if it failed.
  4. If the script fails, **don't run it again** in the same run: running it twice could create a duplicate. Report the error: the next run retries the same folder (step 1, point 0).

### 7c. Numbers
Run `python3 scripts/ab_report.py` (read-only: it only reads Instagram insights). Then:
```
git add ab/
git commit -m "Metrics"
git push origin HEAD:main
```
- Run it in every run that reaches step 7, even if publishing failed, and also when the run stops at step 1.6.
- It never fails the run: copy any `WARNING` line into the summary. Never run it more than once per run.

### 8. Final summary
End the run with a short summary:
- idea used (ID and text), series, title; whether the story was new or already finished
- the story in two sentences; human truth, hook, curiosity, resolution, ending line; mechanism and tension (guide, section 9), and why it should make the 25-44 target react without a request
- duration, music, hashtag set with the size of each tag, any skill that was not available
- outcome: preview created / published (with link) / skipped / error (with reason)
- the last line printed by `scripts/ab_report.py`, plus any `WARNING`
- if `token_refreshed_on` in `config.json` is older than 50 days or not filled in: **"WARNING: refresh the Instagram token"**

## Fixed rules
- Never print, save or commit tokens or keys.
- Never edit the guide, the engine (`variant-c/`), the scripts or `config.json`, and never edit `ab/` by hand.
- Never publish more than one post per run, and never a carousel.
- Never publish if a check in steps 4–5 (quality gate included) didn't pass.
- The Instagram skills only draft: only `scripts/publish_story.py` publishes.
- When a skill and the guide disagree, the guide wins.
