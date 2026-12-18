# Animated reel of a variant B post (step 5b of `CLAUDE.md`)

**Only for posts whose `carousel.json` has `"variant": "B"`.** Posts with variant A follow `REEL-ANIMATED.md`, unchanged.

The B reel has the same idea, the same content and the same look as its B carousel, narrated, with sound effects and music, 9:16. It is written **for the reel's target and goal** (guide, **section 9**): people outside Italy, 25 to 44, who love Italian coffee culture, travel in Italy and coffee at home; the goal is 1,000 quality followers. So it is **not a lesson**: it is one Italian idea told inside a real scene, **30 to 40 seconds**, that opens with a hook built on a tension and closes on an open thought, **never on a request**.

Publishing, retries and the A summary lines work exactly as in `REEL-ANIMATED.md`. The reel caption has its own rules here (point 8).

## Files of variant B

| File | Purpose | Can it change during a run? |
|---|---|---|
| `guide/style-guide.md`, section 9 | target, goal, the five mechanisms, hook tensions, endings, banned direct calls to action | **No** |
| `variant-b/variant.json` → `reel` | the B reel settings: 30 to 40 s, voice at 1.0x, word limits, the strategy checks (`require_plan`, `mechanisms`, `tensions`, on-screen hook and ending, `hide_closing_cta`, `banned_phrases`), pacing of the reveals | **No** |
| `variant-b/reel/reel.html`, `variant-b/reel/vendor/` | the B 9:16 template (look and slides come from `variant-b/carousel.html`) | **No** |
| `scripts/reel_animated/build_reel.py` | the same builder as A: it reads the post's variant, loads the B settings and refuses a reel that breaks them | **No** |
| `posts/<folder>/reel.json`, `reel-caption.txt` | your output | Yes |

## Step 5b for variant B (after the quality gate of step 5 has passed)

The carousel and its caption are final. The reel never changes them.

### 1. Read the strategy
Read **all of section 9** of `guide/style-guide.md` (and reread sections 3 and 4). Every choice below follows it.

### 2. Choose the plan
From the carousel's content, choose:
- **`mechanism`**: the one of the five that fits this idea best (`unwritten rules`, `personal memory`, `slow life`, `sensory ritual`, `practical utility`). A technical post (grind, ratio, temperature) is `practical utility` told inside a morning or a bar; a word or a bar habit is often `unwritten rules`, `personal memory` or `tourist vs local`; a moka or espresso gesture can be `sensory ritual`.
- **`tension`**: the one the hook opens (`rule broken without knowing`, `travel memory`, `tourist vs local`, `unnoticed Italian detail`, `Italian rhythm vs your rhythm`).
- **`why`**: one or two sentences on why the hook and the ending should make the 25-44 target react (comment, share, save, follow) **without** a direct call to action.

Write them in `reel.json` → `"plan"`. They go in the final summary.

### 3. Write the script with `viral-reel-generator`
Read the skill from `reel-skill/viral-reel-generator/` exactly as `REEL-ANIMATED.md` step 5b point 1 describes (the guide wins, no questions, draft only, never invent specifics, same fallback if the files can't be read). Take from that point **only how to read and use the skill**: its style (Punchy), hook length, word limits and "one ask at the end" are A rules and don't apply here. For B:
- Give it the carousel, the caption, the plan of point 2, section 9 of the guide and the limits below. Ask for the hook and a scene-by-scene script, **one scene per slide in the slide order**.
- Use its hook patterns, retention beats and anti-slop rules. Its flow patterns (mechanism, cause and effect, contrast) are welcome, in **short** sentences. Its "callback" ending is allowed only as an open thought.
- **Ignore any call to action it proposes** ("save this", "follow for part 2", "comment X", questions with two options): section 9 forbids them.

**Rules of the B narration** (`posts/<folder>/reel.json`, one scene per slide, same order, `"say"` and optional `"title"`):
- **Scene 1 is the hook**, in the first 3 seconds: its first sentence has **12 words or less** and opens the chosen tension, in the direction of section 9 (adapt it, never copy the examples as they are). No introduction ("Today we talk about…"). The scene can go on with one sentence that sets the Italian scene: the counter, the cup, the moka, a street, the morning.
- **Body:** one idea, explained simply, with a **concrete Italian detail every few seconds** (a word, a gesture, an object, a moment of the day), taken from the slides or the caption. Give the reason in a few words ("because", "so", "that's why") when the slide has one.
- **Same facts as the carousel.** Every fact, figure, habit or Italian detail stated as true must already be on the slides (or in the caption, with its source). Lines that only set a scene or a feeling ("Somewhere in Italy, someone is doing this right now.") are allowed, as long as they claim nothing new. The fact rules (guide, section 4) apply word for word: habits are habits, not laws.
- **The last scene** can recap the idea in one short sentence, then **ends on the open thought** of section 9 (reflective, or a light provocation). **No ask of any kind**: no save, share, follow, comment, tag, and no question asking for an answer.
- **Short sentences:** every sentence has a subject and a verb, mostly 6 to 12 words, **never more than 16**. No telegram chains ("Less water. More body. Sweeter.").
- **Tone:** warm, competent, curious (guide, sections 3 and 9). Never arrogant, never "you're doing it wrong". No banned words, no clichés, no emoji, no brands, US English, "you".
- **Length:** at most **28 words per scene**, **85 to 100 words in total** (the script refuses fewer than 75 or more than 112). The reel lasts as long as the narration, **30 to 40 seconds**; spare time is never filled with silence. If it runs slightly over 40 seconds, the script speeds the voice up to 1.08x at most, otherwise it asks you to cut.
- **Write for the ear**, as for A: numbers and units spelled as spoken, no symbols, hashtags, links or handles, and the same respelling of Italian words (*moka* → "moh-ka", *caffè* → "caf-feh", *ristretto* → "ris-tret-toh", *macchiato* → "mak-kee-ah-toh", *al banco* → "al bahn-koh"). If unsure, avoid the word in the narration.
- **Spoken titles (optional)**, up to 6 words ("The tip.", "Why it turns bitter."). Scene 1 never has one.
- Keep the slide and the line together: the line of scene N is heard while slide N is on screen, and the slide's elements appear one by one while you speak, so follow the slide's order inside the line.

### 4. Write the on-screen text (readable without audio)
Most people watch without sound, so the hook and the ending must be **written on screen** too. Add `"screen"` to two scenes; it changes the reel only, never the carousel:
- **Scene 1** (cover): `"screen": {"title": "..."}`: the hook on screen, **10 words or less**: the spoken hook or a shorter version of it, never the carousel's cover title if that one is a plain topic title. Optional `"subtitle"` (one short line that sets the scene), or `"subtitle": ""` to hide the cover subtitle.
- **Last scene** (closing): `"screen": {"title": "..."}`: the ending thought on screen, **14 words or less**. Optional `"body"`, or `"body": ""` to hide the carousel's closing body.
- The closing slide's call to action (`cta`) **never appears in the reel**: the script removes it.
- The slides in between stay exactly as in the carousel.

Example (6 slides, 92 words):
```json
{
  "plan": {
    "mechanism": "unwritten rules",
    "tension": "rule broken without knowing",
    "why": "Anyone who ordered a latte in Italy wonders if they got a glass of milk; the ending turns the mistake into a shared travel memory, so people comment their own story and think of whoever was with them."
  },
  "scenes": [
    { "say": "You probably ordered this in Italy and got a glass of milk. At an Italian bar, latte simply means milk.",
      "screen": { "title": "You probably ordered this in Italy.", "subtitle": "" } },
    { "say": "..." },
    { "say": "..." },
    { "say": "..." },
    { "title": "The tip.", "say": "..." },
    { "say": "Ask for a caf-feh latte, and the barista knows. Next time you hear latte at an Italian counter, you'll smile.",
      "screen": { "title": "Next time you hear it at the counter, you'll smile.", "body": "" } }
  ]
}
```

### 5. Build it
`python3 scripts/reel_animated/build_reel.py posts/<folder>` (it prints `Variant B ...` and loads the B settings). Exit codes and what to do are the same as in `REEL-ANIMATED.md` step 5b point 2. Exit 2 also comes from the strategy checks (missing or wrong `plan`, missing on-screen hook or ending, a banned phrase): read the message and fix `reel.json`.

### 6. Look at the frames
With the Read tool (all `scene-XX.jpg` in `.reel-build/<folder>/frames/`): text readable, nothing cut off, nothing covered by Instagram's interface (top 250 px, bottom 430 px); the hook is on screen in scene 1 and the ending in the last scene, with no call to action.

### 7. Quality gate of the B reel
- `reel-meta.json`: `"variant": "B"`, `duration` between 29 and 41 seconds, `size_mb` ≤ 18, `plan` present.
- Hook: opens the tension in the plan, 12 words or less spoken, 10 or less on screen, light provocation that nobody could take as an insult.
- Body: one idea; a concrete Italian detail every few seconds; nothing the slides and caption don't say; no sentence over 16 words.
- Ending: an open thought on screen and in the voice; **no** save, share, follow, comment, tag, link, or question asking for an answer.
- Tone: warm and curious, never "you're wrong, Italians do it right"; no banned words or clichés (guide, sections 3, 4, 9).
Fix anything that fails and build again.

### 8. Write `posts/<folder>/reel-caption.txt`
Start from `caption.txt`, but the reel caption follows section 9, not section 7:
1. **Hook** (first line, ≤ 125 characters): makes sense on its own and opens the same tension as the reel, in different words from the spoken hook.
2. **Body:** 1 or 2 short lines that add the scene or the context (a moment, a place, a gesture), from the caption or the slides only.
3. **Ending:** one open line in the direction of section 9. **No closing question** asking for comments, no "save", "share", "follow", "tag", "link in bio".
4. A blank line, then the **same `Sources:` line** as the post, then a blank line and the **same hashtags** as the post.
No emoji, at most 900 characters, nothing that refers to a swipe ("swipe", "slide 3"). Don't call extra skills for this.

Then step 7b (publishing) is the one in `REEL-ANIMATED.md`, unchanged.

## Summary lines (step 8)

As in `REEL-ANIMATED.md`, plus:
- "Reel rules: variant B (`variant-b/REEL-B.md`, guide section 9)" and the total number of words of the narration
- **mechanism**, **tension** of the hook and **why** (from `plan`), the spoken hook, the on-screen hook and the ending line
