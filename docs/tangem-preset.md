# The Tangem style

> These are the rules behind `Style: tangem` and `Style: tangem-light`. Claude checks every draft against them. The same text lives in the skill at `skills/tangem-video-explainer/tangem/STYLE.md`; change both together.

## 1. Colour

- Black, white, and grey only. No accent colour: emphasis comes from weight and size.
- Two grounds; pick one per video and keep it:
  - **Dark** (`Style: tangem`): charcoal `#141414`, white type, cards `#1E1E1E`.
  - **Light** (`Style: tangem-light`): white `#FFFFFF`, black type, grey pills `#F0F0F0`.
- One solid black or solid white beat is allowed for the product or feature name (a full-frame word).
- No gradients, no glow, no film grain, no vignette, no purple or blue tints. The only texture is the drifting halftone dot field (`k.halftone`).
- Photos and screenshots are shown in greyscale (`.tg-gray`) unless the colour carries the point.

## 2. Type

- **Headlines:** heavy grotesque in ALL CAPS (Graphik LC Super; fallback Archivo Black). About 92 px on 9:16, 1 to 3 short lines, tight tracking with explicit word spacing (`word-spacing: 0.12em`), so words never run together.
- **Second line:** ALL CAPS, one step lighter and smaller (about 64 px).
- **Body and labels:** Graphik LC Regular or Medium (fallback Golos Text), sentence case, 34 px and up. Never ALL CAPS body text.
- **Numbers:** Graphik LC Black (fallback Archivo Black), tabular figures.
- No serif and no script faces anywhere.

Graphik LC is Tangem's licensed brand face and is not shipped here. If it is installed (macOS: `~/Library/Fonts` or `/Library/Fonts`; Linux: `~/.local/share/fonts`), the presets find it by name. Otherwise they use the bundled Archivo and Golos Text (both SIL Open Font License 1.1, licences in `fonts/`). Tangem staff: install Graphik LC (the Latin + Cyrillic cut) from the company's licensed font library. It is licensed to Tangem only; do not share the files.

## 3. Captions

- One caption per beat: the whole spoken sentence, two balanced lines, held for the full beat (2.5 to 3.5 s).
- Dark ground: white Medium on a black pill with a faint white outline. Light ground: black on a white pill with a 3 px black outline.
- Bottom of the frame, clear of the platform UI: centred at y ~1500 on 9:16, x ~220 to 860. Never over a screen or a key visual.
- Captions add to the headline; they do not repeat it word for word.

## 4. Layout (9:16, 1080 x 1920)

- Headline block starts at y ~330.
- Key visual between y ~700 and ~1250, one hero visual that fills most of the middle.
- Keep text and key visuals inside x 120 to 888 and y 300 to 1230 so TikTok, Instagram Reels, and YouTube Shorts UI never cover them.
- 16:9 (internal): 80 px margins; headline top-left or centred; same type and colour rules.
- Cards and mockup tiles: radius 40 (tiles) or 30 (cards). Pills fully rounded, 3 px outline or solid.

## 5. Motion

- About 3 seconds per beat; something visibly moves every 1 to 2 seconds.
- Headline entry: "ghost to sharp" (blurred grey to crisp ink in 0.35 s, `k.ghost`).
- Between beats: cross-zoom (out to 1.18, next in from 0.88, `k.scenes`), not hard cuts.
- Signs and diagrams are single-weight line drawings (6 px, round caps) that draw themselves (`k.draw`); checks and tags pop in (`k.pop`); taps show a ring ripple (`k.ripple`); screens and tiles get a slow push-in (`k.push`).
- Hook readable from frame 0, with the sound off.
- No random motion: everything is on the timeline so every frame renders the same way.

## 6. Sound

- No music bed by default. Synthesized sound effects only, on the cue they illustrate:
  - `whoosh` on every cut
  - `tap` on taps, `tick` on counters, `pop` on tags
  - `chime` on a confirmation, `impact` on a strong stamp
- The presets lift an effects-only mix to about -16 LUFS (`sfx_only_lufs`), so the draft plays at a normal level.

## 7. Words

- Start with the answer or a real question. One thought per beat.
- Say what the person can do, not how the technology works. Plain words; explain any term you must use.
- State facts calmly. No superlatives, no exclamation marks, no hype words ("revolutionary", "game-changing", "military-grade").
- Talk to one person ("you"), not to "users".
- Name the product the way it is named on tangem.com.
- Facts: only public ones or ones from an approved brief. Mark anything unconfirmed `[..]` and say so.

## 8. Never in a video

- The Tangem logo redrawn or recoloured. Use only official logo files from the brand team, unchanged; when you have none, leave the logo out.
- Unreleased features, dates, or partner names before their public announcement.
- Real customer balances, amounts tied to a person, prices, or return promises.
- Internal links, internal tool names, or colleague names.
