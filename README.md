# Kit and the Answering Light

An animated mystery-adventure skill: Kit, Mina and Basile, a school locker that
connects by rhythm to a lighthouse 30 km away, and a door that only opens when
both sides play the same beat at the same time.

![Kit, Mina and the red float](references/original.jpg)

## What's inside

- `SKILL.md` — full production skill: story engine and door rules, episode
  structures (short / episode / series arc), idea bank, character bibles for
  Kit, Mina and Basile, script rules, visual and quality spec, audio/SFX,
  proof-first gate, QC checklist, worked 60-second example.
- `assets/Kit.html` — offline rotatable 3D viewer for the lead
  (Key / Listen / Run / Stand acting controls).
- `assets/Kit.png` — lead character reference.
- `assets/demo.html` — bundled 60-second 3D scene.
- `assets/rig/` — editable Three.js rig (procedural meshes, no external fetches).
- `scripts/render_demo.py` — render the sample to a silent MP4
  (Python 3 + Playwright Chromium with WebGL 2 + FFmpeg).
- `references/story.json` — titles, descriptions and chapters in 15 languages.
- `references/en.srt` — English dialogue timing guide.
- `references/rendering.md` — rig module order, pose controls, camera.

## Quick start

Open `assets/Kit.html` in a browser to see Kit. To render the sample:

```sh
python scripts/render_demo.py --out Answering-Light-Demo.mp4
```

Fast test: `python scripts/render_demo.py --seconds 3 --width 640 --out test.mp4`

The sample render is silent; dialogue uses separately supplied or licensed
voices. No voice clones or account keys are included.

## The door rules

1. Sound first — every connection starts with a visible sound.
2. Answering rhythm — same tempo, same pattern, same time, through the brass key.
3. Held handle — let go and the connection slams shut.
4. Small things cross first — water, the red float, the key.
5. The missing beat is personal — honesty solves what technique cannot.
6. Both sides act — every rescue is a duet.

Designed & Developed by M Nouman

MIT licensed. Bundled Three.js keeps its own MIT license in
`assets/rig/lib/LICENSE`.
