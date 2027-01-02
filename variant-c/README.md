# Variant C "Scene" (prototype, not used by any routine)

One animated story per post: a recurring character, one setting, the words appear as they are spoken. No slides, no carousel.

- `rig.js`: the characters. Articulated body (pelvis, two-part spine, neck, head, two-bone arms and legs, hands, feet) computed for every frame; poses are blended, feet stay planted, parts follow each other with a small delay
- `kit.js`: props, camera, moods, steam (SVG + GSAP, rendered with HyperFrames)
- `prototype/story.json`: the story (arc + spoken lines). Structure: BEATS, adapted from the `storytelling-and-narrative` skill (social-media-skills, MIT-0), plus cause and effect
- `prototype/voice.py <work> <music>`: voice, timings, audio mix; `prototype/make.py <work>`: HyperFrames project; then `hyperframes render`
- `prototype/scenes.js`: what happens on screen, tied to the spoken lines

Format reference: @effettovino (format only; characters, palette and drawings are ours).
