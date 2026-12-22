# Animated reel of a variant B post (step 5b of `CLAUDE.md`)

**Only for posts whose `carousel.json` has `"variant": "B"`.** Posts with variant A follow `REEL-ANIMATED.md`, unchanged.

The B reel has the same idea, the same content and the same look as its B carousel, narrated, with sound effects and music, 9:16. It is written **for the reel's target and goal** (guide, **section 9**): people outside Italy, 25 to 44, who love Italian coffee culture, travel in Italy and coffee at home; the goal is 1,000 quality followers. It is one Italian idea in **45 to 60 seconds**: a **hook** that opens a curiosity, a **build-up** that explains it piece by piece, the **resolution** in the second-to-last scene, and an open thought at the end, **never a request**. Only the hook and the ending intrigue: **everything between them explains, clearly**.

Publishing, retries and the A summary lines work exactly as in `REEL-ANIMATED.md`. The reel caption has its own rules here (point 8).

## Files of variant B

| File | Purpose | Can it change during a run? |
|---|---|---|
| `guide/style-guide.md`, section 9 | target, goal, the five mechanisms, hook tensions, endings, banned direct calls to action | **No** |
| `variant-b/variant.json` → `reel` | the B reel settings: 45 to 60 s, voice at 1.0x, word limits, the strategy checks (`require_plan`, `require_arc`, `require_cues`, `mechanisms`, `tensions`, on-screen hook and ending, `hide_closing_cta`, `banned_phrases`), pacing of the reveals | **No** |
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
- **`hook_type`**: the form of the hook: a question, an intriguing sentence, something unexpected, a fun fact, a false myth, a legend or belief to debunk, or another one that fits. Look at the `hook_type` of the last 3 reels and don't default to the same one.
- **`curiosity`**: what the viewer wants to find out after the hook, in one sentence.
- **`resolution`**: the answer, in one sentence. It is said in the **second-to-last scene** and not before.
- **`build_up`**: a list with one line per build-up scene (from scene 2 to the third-to-last): what the viewer learns there and why the resolution needs it. If you can't say why it's needed, the scene doesn't belong in the reel.
- **`why`**: one or two sentences on why the hook and the ending should make the 25-44 target react (comment, share, save, follow) **without** a direct call to action.

Write them in `reel.json` → `"plan"`. They go in the final summary.

### 3. Write the script with `viral-reel-generator`
Read the skill from `reel-skill/viral-reel-generator/` exactly as `REEL-ANIMATED.md` step 5b point 1 describes (the guide wins, no questions, draft only, never invent specifics, same fallback if the files can't be read). Take from that point **only how to read and use the skill**: its style (Punchy), hook length, word limits and "one ask at the end" are A rules and don't apply here. For B:
- Give it the carousel, the caption, the plan of point 2, section 9 of the guide and the limits below. Ask for the hook and a scene-by-scene script, **one scene per slide in the slide order**.
- Use its hook patterns, retention beats and anti-slop rules. Its flow patterns (mechanism, cause and effect, contrast) are welcome, in **short** sentences. Its "callback" ending is allowed only as an open thought.
- **Ignore any call to action it proposes** ("save this", "follow for part 2", "comment X", questions with two options): section 9 forbids them.

**Rules of the B narration** (`posts/<folder>/reel.json`, one scene per slide, same order, `"say"` and optional `"title"`):
- **Scene 1 is the hook**, in the first 3 seconds: its first sentence has **12 words or less** and opens the chosen tension, in the direction of section 9 (adapt it, never copy the examples as they are), in the form chosen in `hook_type`. No introduction ("Today we talk about…"). The scene can go on with one sentence that sets the Italian scene: the counter, the cup, the moka, a street, the morning.
- **Build-up (scene 2 to the third-to-last): explain, don't tease.** Each scene makes one point the viewer can repeat afterwards, with its reason, and picks up from the scene before ("the first clue", "because", "so", "then"). No vague lines, no second hook, no side facts. Don't give the answer away yet.
- **Resolution (second-to-last scene):** answers the hook openly, in full, using the pieces already explained, and says why ("So what drowns is the gelato. That's why…"). It must be clear to someone who heard it once.
- **Follow-the-thread test:** read only the spoken lines, without the slides. You must be able to say what the hook made you curious about, what each scene added, and what the answer is. If not, rewrite.
- **Same facts as the carousel.** Every fact, figure, habit or Italian detail stated as true must already be on the slides (or in the caption, with its source). Lines that only set a scene or a feeling ("Somewhere in Italy, someone is doing this right now.") are allowed, as long as they claim nothing new. The fact rules (guide, section 4) apply word for word: habits are habits, not laws.
- **The last scene** comes after the answer: it can recap the idea in one short sentence, then **ends on the open thought** of section 9 (reflective, or a light provocation). **No ask of any kind**: no save, share, follow, comment, tag, and no question asking for an answer.
- **Short sentences:** every sentence has a subject and a verb, mostly 8 to 15 words, **never more than 20**. They connect to each other: a string of short separate statements is hard to follow. No telegram chains ("Less water. More body. Sweeter.").
- **Tone:** warm, competent, curious (guide, sections 3 and 9). Never arrogant, never "you're doing it wrong". No banned words, no clichés, no emoji, no brands, US English, "you".
- **Length:** **125 to 155 words in total** (the script refuses fewer than 115 or more than 165), at most **45 per scene** and at least **18** in every scene between the first and the last, so no scene flashes by. At least 5 scenes. The reel lasts as long as the narration, **45 to 60 seconds**; spare time is never filled with silence. If it runs slightly over 60 seconds, the script speeds the voice up to 1.08x at most, otherwise it asks you to cut.
- **Write for the ear**, as for A: numbers and units spelled as spoken, no symbols, hashtags, links or handles, and the same respelling of Italian words (*moka* → "moh-ka", *caffè* → "caf-feh", *ristretto* → "ris-tret-toh", *macchiato* → "mak-kee-ah-toh", *al banco* → "al bahn-koh"). If unsure, avoid the word in the narration.
- **Spoken titles (optional)**, up to 6 words ("The tip.", "Why it turns bitter."). Scene 1 never has one.
- Keep the slide and the line together: the line of scene N is heard while slide N is on screen, and the voice says what the slide shows, in the slide's order. Don't leave a block of text on screen that the voice never mentions.
- **`cues`: the text appears when it is spoken.** The slide's title (or the myth) shows at once; for **every other element** that appears (body, highlight, each step, each column, verdict…), in order, `"cues"` has a short phrase copied exactly from that scene's `"say"`. The element appears when the voice reaches it. Put the last cue early enough to leave time to read (the script asks for at least 2 seconds). An element removed with `"screen"` needs no cue.

### 4. Write the on-screen text (readable without audio)
Most people watch without sound, so the hook and the ending must be **written on screen** too. Add `"screen"` to those two scenes; it changes the reel only, never the carousel:
- **Scene 1** (cover): `"screen": {"title": "..."}`: the hook on screen, **10 words or less**: the spoken hook or a shorter version of it, never the carousel's cover title if that one is a plain topic title. Optional `"subtitle"` (one short line that sets the scene), or `"subtitle": ""` to hide the cover subtitle.
- **Last scene** (closing): `"screen": {"title": "..."}`: the ending thought on screen, **14 words or less**. Optional `"body"`, or `"body": ""` to hide the carousel's closing body.
- The closing slide's call to action (`cta`) **never appears in the reel**: the script removes it.
- The slides in between stay as in the carousel. On a `text` slide you may shorten the `"body"` or hide the `"highlight"` (`""`) with `"screen"` when there is more to read than the voice says.

Example (6 slides, 149 words):
```json
{
  "plan": {
    "mechanism": "sensory ritual",
    "tension": "travel memory",
    "hook_type": "unexpected fact",
    "curiosity": "Why would anyone name a dessert drowned, and what is drowning in it?",
    "build_up": [
      "The word affogato comes from the verb to drown, so something in the dessert must end up under the surface.",
      "Poached eggs are called drowned eggs, so in the kitchen the word means covered in liquid.",
      "The cup holds cold gelato and, next to it, hot espresso: the only liquid that could cover something."
    ],
    "resolution": "The espresso is poured over the gelato, so the gelato drowns: affogato al caffè means drowned in coffee.",
    "why": "Anyone who ate an affogato in Italy finds out its name was telling them something, and stays to learn what; the ending turns the melting gelato into a thought about moments that don't wait, so people recall who was at that table without being asked."
  },
  "scenes": [
    { "say": "You may have ordered a dessert in Italy that's named drowned. That's an odd name for something sweet.",
      "screen": { "title": "You may have ordered a dessert named “drowned”.", "subtitle": "" } },
    { "say": "It's called af-foh-gah-toh, and it comes from the Italian verb for to drown. So something in this dessert has to end up under the surface.",
      "cues": ["it comes from", "something in this dessert"] },
    { "say": "The first clue is eggs. In Italian, poached eggs are called drowned eggs, because they cook in hot water. So in the kitchen, drowned simply means covered in liquid.",
      "cues": ["In Italian, poached", "in the kitchen"] },
    { "say": "The second clue is the cup. It starts with a scoop of gelato, usually vanilla or plain milk. Next to it there's a shot of espresso, hot and just brewed.",
      "cues": ["a scoop of gelato", "a shot of espresso"] },
    { "say": "Then the espresso is poured over the gelato, until the scoop sits in hot coffee. So what drowns is the gelato. That's why the full name, af-foh-gah-toh al caf-feh, means drowned in coffee.",
      "cues": ["the espresso is poured", "what drowns", "the full name"] },
    { "say": "Most desserts wait for you. This one starts to disappear the moment it arrives.",
      "cues": ["This one"],
      "screen": { "title": "Most desserts wait for you.", "body": "This one starts to disappear the moment it arrives." } }
  ]
}
```

### 5. Build it
`python3 scripts/reel_animated/build_reel.py posts/<folder>` (it prints `Variant B ...` and loads the B settings). Exit codes and what to do are the same as in `REEL-ANIMATED.md` step 5b point 2. Exit 2 also comes from the strategy checks (missing or wrong `plan`, missing on-screen hook or ending, a scene that is too short, missing `cues`, a banned phrase): read the message and fix `reel.json`.

### 6. Look at the frames
With the Read tool (all `scene-XX.jpg` in `.reel-build/<folder>/frames/`): text readable, nothing cut off, nothing covered by Instagram's interface (top 250 px, bottom 430 px); the hook is on screen in scene 1 and the ending in the last scene, with no call to action.

### 7. Quality gate of the B reel
- `reel-meta.json`: `"variant": "B"`, `duration` between 44 and 61 seconds, `size_mb` ≤ 18, `plan` present.
- Hook: opens the tension in the plan, 12 words or less spoken, 10 or less on screen, light provocation that nobody could take as an insult.
- Build-up: every scene explains one needed piece and follows from the one before; nothing vague, no side facts; nothing the slides and caption don't say; no sentence over 20 words.
- Resolution: the second-to-last scene answers the hook in full, and no earlier scene gives it away.
- The follow-the-thread test passes on the spoken lines alone.
- Ending: an open thought on screen and in the voice; **no** save, share, follow, comment, tag, link, or question asking for an answer.
- Tone: warm and curious, never "you're wrong, Italians do it right"; no banned words or clichés (guide, sections 3, 4, 9).
Fix anything that fails and build again.

### 8. Write `posts/<folder>/reel-caption.txt`
Start from `caption.txt`, but the reel caption follows section 9, not section 7:
1. **Hook** (first line, ≤ 125 characters): makes sense on its own and opens the same tension as the reel, in different words from the spoken hook. The caption never gives the answer away.
2. **Body:** 1 or 2 short lines that add the scene or the context (a moment, a place, a gesture), from the caption or the slides only.
3. **Ending:** one open line in the direction of section 9. **No closing question** asking for comments, no "save", "share", "follow", "tag", "link in bio".
4. A blank line, then the **same `Sources:` line** as the post, then a blank line and the **same hashtags** as the post.
No emoji, at most 900 characters, nothing that refers to a swipe ("swipe", "slide 3"). Don't call extra skills for this.

Then step 7b (publishing) is the one in `REEL-ANIMATED.md`, unchanged.

## Summary lines (step 8)

As in `REEL-ANIMATED.md`, plus:
- "Reel rules: variant B (`variant-b/REEL-B.md`, guide section 9)" and the total number of words of the narration
- **mechanism**, **tension**, **hook type**, **curiosity**, **resolution** and **why** (from `plan`), the spoken hook, the on-screen hook and the ending line
