# Animated stories: from an idea to the video

Every post is **one video of 40 to 66 seconds**: a short story with people in a place, drawn and animated, told by a voice. No slides, no carousel, no lecture. Read this file whole before writing. Full examples: `variant-c/example/` and `posts/2027-01-04-the-bar-at-eight/` (read both `story.json` and `scenes.js` of the second one).

Order, never changed: **idea → facts → story → spoken lines → animation → caption**.

## 1. The story (method: BEATS)

The sheet's column F (*Storia*) is the brief of the story: setting, misunderstanding, ending. Keep its heart, improve the rest. If it is empty, invent the story with the same method. If a fact in it has no source, change the fact, not the rules.

1. **B, before:** who is Sam today, and what does Sam believe? (Sam is the viewer: always "you".)
2. **E, event:** something small and concrete goes wrong or odd.
3. **A, attempt:** Sam tries to make sense of it, and gets it wrong or only half right.
4. **T, turn:** a person, an object or a gesture shows what was really going on. This is where the knowledge of the idea lives.
5. **S, shift:** Sam comes back to the same situation and acts differently.

Tests before writing a line:
- Say it with **but / so**, never "and then": "You ordered a latte, **but** a glass of milk came, **so** you…". If two beats join with "and then", one of them goes.
- **Human truth** first (`human_truth`): a feeling anyone has had, not a coffee fact. "You can know every word and still show up in the wrong place."
- **One** misunderstanding, one place (two at most), two or three people who speak with gestures.
- Everything said can be **seen**. If a line has no picture, rewrite it: not "espresso culture is social" but "nobody had sat down".
- The information is what solves the story. If you can remove it and the story still works, it's the wrong story. If you can remove the story and only a list remains, it isn't a story.
- Nobody is stupid, nobody is scolded. Sam is curious, Italians are kind. Made-up people and small events are fine, they are fiction; **every statement about Italy, coffee, history or numbers is a fact** and needs a source (guide, section 4).

Vary from the last three stories: hook form, setting or hour, who the guide is, how it ends.

## 2. story.json

Fields: `id` and `idea` (from the sheet, in Italian), `series` (English name, guide section 6), `title` (≤ 6 words, never shown), `human_truth`, `hero`, `guide`, `place`, `arc` {setup, problem, turning_point, payoff}, `emotion` (from … to …), `curiosity` (what the viewer wants to find out), `resolution` (the answer), `mechanism` and `tension` (guide, section 9), `why` (why it should be commented, shared, saved, followed with no request), `sources` (list), `cover_second` (the second of the video used as cover on the profile: a clear picture, default 1), `beats`.

`beats`: 6 to 10, each `{ "id": "...", "lines": [ { "say": "...", "show": "..." } ] }`.
- `say` is for the ear: no digits or symbols; Italian words and names respelled for an English voice (*cornetto* "kor-net-toh", *aperitivo* "ah-peh-ree-tee-voh", *macchiato* "mak-kee-ah-toh", *caffè* "caf-feh", *Giulia* "Joolia", *moka* "moh-ka", *al banco* "al bahn-koh").
- `show` is for the eye, only if different from `say`: correct spelling, and the **key words between \*asterisks\*** (about every other line; they are highlighted).
- optional: `"pause"` seconds before a line, `"hold"` on a beat (seconds of silence after it).

| Part | Beats | Rule |
|---|---|---|
| Hook | first | ≤ 16 words in 1 or 2 lines. A person in a situation that doesn't add up, understood in 3 seconds without sound. Viewers decide here: most leave before second 8 |
| Problem and attempts | 2nd to 3rd-to-last | each beat changes something; a new picture at least every 4 seconds |
| Answer | second-to-last | solves the hook explicitly, in the hook's own words |
| Ending | last | Sam, changed, in one image. An open thought, never a question or a request |

100 to 175 words, sentences ≤ 20 words and mostly under 12, past tense for the story and present for what is true today. Voice and banned words: guide, sections 3 and 9.

Read it aloud in your head once as an American who has never been to Italy, once as an Italian. Rewrite what the first doesn't follow and what the second would correct.

## 3. scenes.js

Two functions: `window.buildScenes(stage)` (the drawing) and `window.animate(tl, TM, pills)` (the movement). **Copy the structure of `posts/2027-01-04-the-bar-at-eight/scenes.js`** and change the content. Everything is drawn in code.

### Drawing
World units: the floor is `y = F` (1300), a person is about 800 tall, the frame shows 1080 × 1920 at zoom 1. Captions cover the lowest part of the frame, so what matters stays above the floor. Put pieces **back to front**: place, back people, counter, things on it, front people.

- **Places** (`window.SETS`): `square()`, `room({ wall, clock })`, `door()`, `barCounter()` (top at `F - 446`, x -20 to 540), `window(id, x, y, w, h)`, `priceList()`, `night(id)`, `lamps(id)`, `kitchen(id)` (worktop at y 850, stove around x 260), `plain()`, `skies(id,…)`, `clock(id, x, y, scale)`, `house`, `win`, `shelf`. In one world: bar x -20..1060, its door x 1060..1100, the square x 1100..2450. `night` and `lamps` go right after `room`, behind the people.
- **Props** (`window.KIT`, origin at the bottom centre): `cup({ steam, milk })`, `pastry(scale)`, `cornetto`, `plate(inner)`, `panino`, `wine(colour)`, `tumbler`, `olives`, `moka`, `receipt`, `newspaper`, `coin`, `table(h, w)`, `chair(colour)`, `counter(w, h)`, `machine`, `tag(id, a, b)`, `calendar`, `page`, `phone(id, { name, msgs, ys })`, `pigeon`. Missing something (a shaker, a tall glass, a train, a boat)? Draw it in this post's `scenes.js` in the same style: flat shapes, ink outline `ST`, palette `KIT.C`, at most two tones per object.
- **People** (`SETS.wear(who, overrides)`, then `RIG.make(id, look)`): `sam` (the visitor, the viewer), `ada` (the barista), `giulia` (the friend), `marco` (a regular), `nino` (an older regular), `old` (a man of another century). They are always the same people: change clothes only if the story needs it. Extra people: override skin, hair, `hairStyle` (bob, short, bun, long, curly), shirt. What a hand holds goes in `prop`, each thing with its own id, hidden at the start.
- **No drawn words** except short signs a place really has (BAR, a clock time, a price list). The captions are made by the template.

### Movement
`const S = STAGE.start(tl, TM, pills)`: `S.s("beat")` start of a beat, `S.t("beat", line)` start of a spoken line, `S.total`. **Tie every movement to these, never to fixed seconds**: the picture changes on the word.
- Scenes: `S.scene(n, from, to)` (pieces of `X.mount`), `S.set(n, [x, y, zoom])`, `S.cam(n, [x, zoom], [x, zoom], t, d)`, `K.cam("cam1", [x, y, z], …)`, `S.wipe(t, …)` at every change of time or place, `S.pill("8 AM", from, to)` label on top, `S.clock`, `S.fade`, `S.hide(ids)` at the start, `K.show(id, t, on)`, `K.from(id, {…}, {…}, t, d, ease)`.
- People: `const sam = S.on("sam", from, to)` puts the person on stage (again later with `RIG.stage("sam", from, to)`); then `.at(t, x, dir, "POSE", {…})` **at the start of every appearance**. Poses: EASY, COUNTER, CHEST (a cup held at the chest), CARRY, READY, SEAT, TIRED, AT_MOUTH.
- Gestures, each starting when the one before has ended: `walk(t, seconds, x, steps)` (one step pair ≈ 260 units), `turn(t, dir)`, `nod(t, n, size)`, `gaze(t, angle)` (negative = up), `take(t, x, y, on, off)` and `drop` (hand on the counter: x 176 to 262, y about -500), `sip` (1.7 s), `bite` (1.7 s), `point`, `wave`, `shrug`, `laugh`, `surprise`, `think`, `talk(t, d)`, `counter`, `sit` (from READY, 1.25 s), `down` (arms down), `serve`, `hand(t, "open" | "grip" | "point")`, and `key(t, d, {channels}, ease)` for anything else.
- Faces: `K.mood(id, "happy" | "worried" | "wow" | "calm", t)`. Blinks as in the last lines of the example. End with `S.finish()`.

How it should look: bodies move in one flow (anticipation, move, settle), people react to each other, whoever isn't acting still breathes, looks or nods. Never two people in the same spot (leave 200 units between them), never a hand in front of a face for more than an instant, never an object that floats or appears in an empty hand without a gesture.

## 4. Build and check

1. `python3 variant-c/build.py posts/<folder> --check` (fast, no video). Exit 2: fix what it says, run again. It also prints when each line starts.
2. **Look at the three sheets** in `.reel-build/<folder>/sheets/` with the Read tool, all of them, and answer in order:
   - Without reading the captions, is the story clear? Who, where, what went wrong, how it ends?
   - Does every picture show what the line says, at that moment?
   - Anybody cut in half, overlapping, floating, doubled, facing the wrong way? Any prop left over from a scene before?
   - Is the first second a clear, curious picture?
3. Close-ups of every gesture with an object and of anything doubtful: `--at 12.3 12.5 12.7 --crop 900:900:90:240`.
4. Fix, then `--check` again. Errors of the motion check must be zero; look at each warning.
5. When all is right: `python3 variant-c/build.py posts/<folder>` (3 to 5 minutes, use a timeout of 10 minutes). It writes `reel.mp4` and `reel-meta.json`.

Ten `--check` rounds at most. If it still isn't right, simplify the scenes (fewer people, one place, fewer gestures) and keep the story: a simple, correct animation is better than a rich, broken one. Never publish one with a visible error.

Exit 3 is a technical problem: the run logs `error` and stops (`CLAUDE.md`, step 5).
