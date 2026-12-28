---
name: kit-answering-light
description: Create or adapt Kit and the Answering Light animated stories — Kit, Mina and Basile, the school locker that connects by rhythm to a lighthouse 30 km away. Use for this cast, setting, character poses, episode scripts, or short 3D video demos with the supplied Three.js rig.
---

# Kit and the Answering Light

Animated mystery-adventure for kids and families. One school locker, one lighthouse
30 km away, and a door that only opens when two people play the same rhythm at the
same time. Warm school comedy on one side, cold storm rescue on the other, and a
sound the hero is ashamed of turns out to be the missing beat.

Use the current request to determine language, format and scope. Unspecified lead:
Kit. Unspecified language: match the user's language (original production language
is French; `references/story.json` carries titles/descriptions/chapters in 15
languages — reuse them, re-time chapter text to the actual edit).

## Quick start (supplied sample)

- See the lead: open `assets/Kit.html` (offline rotatable viewer; Key / Listen /
  Run / Stand change his acting, Spin toggles the turntable) and `assets/Kit.png`.
- Render the sample: Python 3 + Playwright (Chromium with WebGL 2) + FFmpeg on PATH.
  From the skill directory:
  `python scripts/render_demo.py --out Answering-Light-Demo.mp4`
  (`--seconds 3 --width 640` is a fast test.) Silent 60-second sample, 24 fps,
  from the included 3D scene. Dialogue timing guide: `references/en.srt`.
  The package contains no voice clones or account keys. Never claim a silent
  render includes dubbing.
- Composition/color reference for promo art: `references/original.jpg`. Keep the
  oversized comic headline out of story shots unless requested.

## The story engine (how every episode works)

### The door rules — never break these

1. **Sound first.** Every connection starts with a specific, visible sound:
   a fish landing in a sneaker, three taps on locker 17, a sneaker squeak.
   The viewer must see the source of the sound before anyone explains it.
2. **Answering rhythm.** Two doors connect only while both sides play the same
   live rhythm through the notched brass key. Same tempo, same pattern, same time.
3. **Held handle.** The connection lasts only while a hand holds the handle.
   Let go — even by accident, even mid-sentence — and it slams shut.
   Track which hand holds the handle and which holds the prop in every shot.
4. **Small things cross.** Water, the little red float and the key can cross.
   People cannot — until the episode earns it. Objects crossing is proof;
   people crossing is climax.
5. **The missing beat is personal.** The rhythm is never just hard; it is missing
   a sound one character is embarrassed by (Kit's nervous heel squeak) or a sound
   only the other side can make. Technique solves the lock, honesty solves the beat.
6. **Both sides act.** Mina is never a damsel waiting. She signals, builds, climbs,
   throws, times and rescues from her side. Every rescue is a duet.

### Episode structure

**Short (45–90s, teaser or complete mini-story)**
1. Hook sound + impossible object (0–5s): fish in the sneaker, second floor.
2. Three taps, three knocks back, a voice (5–15s).
3. One object crosses; stakes named in one line (15–30s).
4. Connection breaks or rhythm fails (30–45s).
5. Teaser ending: missing sound or answering light. Complete ending: duet rescue.

**Episode (8–20 min)** — follow the chapter spine in `references/story.json`:
impossible object → the sound you hate → one door, two hands → voice in the wind →
Basile's solo → the float's real job → light signal → ten centimetres short →
hatch overhead → one beat too many → how to make a door → someone to say goodbye to.
Plant every solution object in act one; pay it off in act three. One new door rule
revealed per episode, never two.

**Series arc:** locker 17 is one of many answering doors. Each episode: new door,
new rhythm, new faraway place, same trio. Season question: who built the doors,
and why does the lighthouse light answer in Kit's rhythm? End episodes on an
answering light or a knock from somewhere new — never on a full explanation.

### Idea bank (each passes: specific sound + personal missing beat + duet rescue)

- The library book that drips seawater; rhythm is a page-turn pattern.
- Gym locker connects to a mountain weather station; missing beat is a jump-rope count.
- Mina's float returns with a message tied in a knot only Basile can read by touch.
- The school bell and the lighthouse foghorn fall into the same tempo for one minute.
- A door that only opens for a rhythm played backwards; Basile must unlearn his solo.
- Kit must teach the whole class the squeak rhythm without being laughed at.
- Storm knocks the beacon off-beat; Mina conducts the light by hand.
- Two lockers answer each other; the trio must choose which knock to trust.

Scenario test — an idea qualifies only if all three are strong: What is the
specific opening sound? What personal sound is missing from the rhythm? What does
each side physically do in the rescue? Weak answer = kill the idea.

## Character bibles (consistency is law)

### Kit — the listener
- Smooth white head, cyan ear pads, three blue dots on each cheek, yellow bolt,
  cobalt hoodie, dark trousers, blue sneakers. Never change palette or dot count.
- Superpower: his gaze finds the sound before his head turns. Stage it every time:
  eyes snap, beat, head follows.
- Tell: nervous heel rub / sneaker squeak against the floor. It is shame in act one,
  the missing beat in act three. Never play it only for laughs.
- Acting: big eyes, brows high when listening, mouth small until the shock beat.
  Hands busy — key, handle, float. He holds things like they might answer.

### Mina — the signaler
- Red knit cap with crooked cream pompom, yellow raincoat, dark braids.
  Pompom always crooked, always on the same side.
- Superpower: practical courage. She throws, climbs, ties, times waves, conducts
  the beacon. First line is always an instruction, never a scream for help
  ("Hey! Boy in blue! Catch that red thing!").
- Acting: chin up, brows angled, pointing and reaching toward camera through the
  door. Wet, wind-blown, unbothered.

### Basile — the rhythm keeper
- Chestnut curls, round glasses, burgundy varsity jacket with cream sleeves.
- Superpower: perfect rhythm memory — every sound, even ringtones. He teased Kit
  once; every episode he repays it by keeping time when it matters.
- Acting: fingers tapping surfaces, head counting beats, glasses pushed up before
  the solo. Comedy from precision, never from cruelty.

### Supporting cast (optional, one per episode max)
Keep the trio central. A teacher who almost opens locker 17, Mina's little brother
at the lighthouse, or a classmate who hears one knock — each must add a rhythm,
a deadline, or a witness, or they are cut.

Consistency rules: same outfit every episode; silhouettes readable at thumbnail
size; Kit cobalt/yellow, Mina red/yellow, Basile burgundy/cream — never swap
signature colors between characters. Check first and last frame against
`assets/Kit.png` and the promo reference.

## Script rules

- **Second-person hook narration** for teasers/trailers ("A fish just fell into
  your shoe. On the second floor of your school.") — present tense, short lines,
  one fact per line. Dialogue takes over once the door answers.
- Lines under 12 words where possible. Rhythm lines are counted, not described:
  show "tap, tap, tap" as sound and action, never as exposition.
- Every episode names the stakes in numbers once: 30 km, three knocks, ten
  centimetres, one beat. Counted danger is clear danger.
- The embarrassing sound is named kindly. The joke is the situation, never Kit.
- Mina's dialogue: verbs first. Basile's: counts and corrections. Kit's: questions
  that become decisions.
- EN/FR (and the other story.json languages): translate rhythm words as sounds,
  keep names Kit/Mina/Basile, keep locker 17 and 30 km in every language.
  Re-time subtitles to the actual edit; chapter times belong to the long film.
- End line options: an answering knock, a light blinking in rhythm, or Mina's
  instruction for next time. Never end on explanation.

## Visual and quality spec

- **Two palettes, one cut.** School: warm tiles, turquoise lockers, golden window
  light. Lighthouse: cold storm blues, moving sea, rotating beacon, rain streaks.
  The door frame carries the other side's palette into the shot — that contrast
  is the poster.
- **Camera:** push in on the listening face; match reach direction across cuts
  (hand through door keeps screen direction); wide only to establish the 30 km
  gap or the wave height. No static locked shot longer than one line.
- **Animation:** three motion layers in every shot — character acting, camera
  movement, living environment (rain, sea, beacon, locker-room dust/light).
  A still image with zoom is a failed shot. Eased motion, anticipation before
  taps, settle after impacts, secondary motion on pompom, braids, hoodie strings.
- **Acting beats:** gaze-before-head (Kit), instruction point (Mina), finger-count
  (Basile), heel squeak, handle grip tightening as connection strains.
- **Props as characters:** brass key (notched, warm glint), red float (warm,
  dripping, number on it), fish (alive, offended). Props keep size, color and
  hand continuity across every cut.
- **Captions:** 2–4 word chunks, bold, high contrast, synced to dialogue,
  never covering faces or the key/float. Sound captions for the plot sounds
  ([Three knocks], [Sneaker squeaks]) — they are story, not decoration.

## Audio and SFX

- Plot sounds are event-locked and visible: taps, knocks, squeak, splash, wave
  smash, beacon hum, key jingle. No sound without its on-screen source.
- Music: warm plucked school theme vs low storm strings; the two themes share
  one rhythm motif that locks together when the door connects.
- Dialogue forward, music bed low, final loudness −14 to −15 LUFS, true peak
  under −0.3 dBTP. Verify voiceover/dialogue by transcript before final render.
- Licensed or supplied voices only. No voice clones, no account keys in package.

## Working with the 3D source

Editable rig in `assets/rig/` (Three.js, procedural meshes, no external fetches).
See `references/rendering.md` for module order, pose controls and camera.
Work on copies of the scene; adapt staging, camera, timing and props to the new
story before rendering. At 24 fps a one-minute master is frames 0–1439.
Bundled Three.js license (`assets/rig/lib/LICENSE`) stays with redistributions.

## Proof-first gate (before any full episode)

1. Build a 12-second proof: hook sound, three taps/knocks, one object crossing,
   one character acting beat per lead, both palettes, one door connection.
2. Judge the proof against `assets/Kit.png` and `references/original.jpg`:
   character consistency, palette contrast, acting readability with sound off,
   caption sync, prop hand continuity.
3. Only after the proof passes, build the full short/episode. Hold series
   templates and translated versions until the proof verdict lands.

## QC checklist (all must pass)

- Opening sound visible with its source in the first 5 seconds.
- Door rules unbroken: rhythm matched, handle held, small things cross first.
- Mina acts; rescue is a duet; missing beat is personal and paid off.
- Characters identical first/last frame: Kit dots/bolt/hoodie, Mina cap/pompom/
  raincoat, Basile curls/glasses/varsity.
- Hand continuity: handle hand vs prop hand correct in every shot; reach
  direction preserved across cuts.
- Three motion layers per shot; no slideshow, no frozen background.
- Captions synced, faces/props uncovered; plot sounds captioned.
- Decode export: frame count = duration × fps; opening, prop handoff, door
  state and final image checked; adjacent cuts re-checked after each repair.
- Audio loudness in range; transcript verified; no unlicensed voices/music.
- Ending is a knock, a light, or an instruction — not an explanation.

## Worked example (60s short, original)

0–5s: Fish lands in Kit's sneaker, second floor, school bell fading. Basile,
deadpan: "Swim bag again?" 5–15s: Kit taps locker 17 three times with the brass
key. Three knocks back. Mina's voice: "Boy in blue! Catch!" Red float crosses,
warm and dripping. 15–30s: "Lighthouse. Thirty kilometres. Wave took the door."
Basile pulls Kit's hood, handle slips, connection slams. Only the fish remains.
30–45s: Basile replays the knock rhythm on the locker — one beat missing. Kit's
heel squeaks. Silence. Basile: "There it is." 45–60s: Taps + squeak + Mina's
answering knocks lock the rhythm; door opens on storm light; Mina reaches
through with the float's twin. Cut on her line: "Next time, knock louder."
