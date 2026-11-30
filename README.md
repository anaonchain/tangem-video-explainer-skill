# Tangem Video Explainer (Claude Code skill)

A Claude Code skill that turns a topic, a doc, or a link into a short animated explainer video in the Tangem look: black and white, heavy ALL CAPS headlines, captions, and sound effects. Vertical 9:16 for social by default.

![Frames from the example video: a key draws itself, slides into a card, a signature and a check appear, a padlock closes](docs/assets/example-contact.jpg)

*The bundled example: "self-custody in 12 seconds", rendered with `Style: tangem` (shown with Graphik LC; without it the bundled Archivo and Golos Text are used).*

**Good for:** storyboards, animatics, and first drafts that show how an idea moves.

**Not for:** final production. It animates with code, not a motion tool, so it does not replace the motion team's finished films. See [Limits](docs/limits.md).

## Install in Claude Code (3 steps)

You need macOS or Linux with `ffmpeg`, Python 3.10+, and Node.js 22+ (macOS: `brew install ffmpeg python node`).

1. **Get the repo**
   ```sh
   git clone https://github.com/anaonchain/tangem-video-explainer-skill.git
   ```
2. **Copy the skill into Claude Code's skills folder**
   ```sh
   mkdir -p ~/.claude/skills && cp -R tangem-video-explainer-skill/skills/tangem-video-explainer ~/.claude/skills/
   ```
3. **Restart Claude Code and ask for a video.** The first run checks your tools and downloads a headless Chrome for rendering (about 400 MB, once).

## Example prompt

```text
/tangem-video-explainer Make a 20-second vertical explainer: what a seed phrase is and why
you should never type it into a website. Use only public facts. Captions on, no voice.
```

Claude writes the script, builds the graphics, renders a draft, runs 10 automatic checks, and opens a review page in your browser where you can pause on any frame and leave notes. It then fixes what you noted and renders the next draft.

## The Tangem preset

- `Style: tangem`: charcoal ground, white type. `Style: tangem-light`: white ground, black type.
- Black, white, and grey only; no accent colour, gradient, glow, or grain.
- Headlines in heavy ALL CAPS: Graphik LC when it is installed on your machine, else the bundled Archivo. Body in Graphik LC or the bundled Golos Text (with Cyrillic).
- One caption per beat, two balanced lines on a pill, at the bottom clear of the Reels / TikTok UI.
- Motion: headline "ghost to sharp" entry, cross-zoom between beats, line drawings that draw themselves, tap ripples, a drifting dot field.
- Sound: effects on each cue, no music bed.

Full rules: [skills/tangem-video-explainer/tangem/STYLE.md](skills/tangem-video-explainer/tangem/STYLE.md).

## Reusable animated elements

`skills/tangem-video-explainer/components/` is the slot for the team's library of ready-made elements (icons, badges, transparent animations). Every render can use them. How to add one: [docs/add-your-own-elements.md](docs/add-your-own-elements.md).

## Docs

The full team guide is in [docs/](docs/README.md) (also published on GitBook).

## Credits and licence

Built on [video-explainer](https://github.com/petergyang/video-explainer) by Peter Yang (MIT). This edition adds the Tangem preset, kit, components slot, example, and docs, under the same MIT License. Bundled fonts are under the SIL Open Font License. Details: [CREDITS.md](CREDITS.md) and [LICENSE](LICENSE).

Tangem's name and look are Tangem's brand. This repo ships no logo files and no licensed fonts.
