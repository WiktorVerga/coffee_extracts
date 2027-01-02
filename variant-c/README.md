# Variant C "Scene": animated stories

One video per post: a short story with recurring characters, drawn in code and animated, the words appear as they are spoken. No slides, no carousel.

- `STORY.md`: the rules, from the idea to the video (read by the routine)
- `build.py`: checks the text, makes voice and timings, checks the motion, draws the contact sheets, renders the video
- `variant.json`: limits of the text and of the video, phrases not allowed
- `rig.js`: the characters. Articulated body (pelvis, two-part spine, neck, head, two-bone arms and legs) computed for every frame
- `kit.js`: props, moods, camera, steam; `sets.js`: places and cast; `stage.js`: poses, gestures, direction; `check.js`: motion check
- `index.html`: the page HyperFrames renders (captions, paper grain)
- `example/`: the first story, as a reference (the second is `posts/2027-01-04-the-bar-at-eight/`)

Publishing: `scripts/publish_story.py`. Story structure: BEATS, adapted from the `storytelling-and-narrative` skill (social-media-skills, MIT-0). Format reference: @effettovino (format only; characters, palette and drawings are ours).
