# Credits

## The original skill

This package is built on **video-explainer** by **Peter Yang**:
https://github.com/petergyang/video-explainer (MIT License, copyright notice kept in `LICENSE`).

Based on upstream commit `be2f729161585be2482f6a5699e8cfb47da3daeb` (25 Nov 2026). All of the pipeline (script format, narration, HyperFrames build, render, QA, review page) and the Motion, Illustrated, and 3D engines are his work.

Rendering runs on [HyperFrames](https://github.com/heygen-com/hyperframes), downloaded by `setup.sh` at first use, not bundled.

## Fonts (bundled, SIL Open Font License 1.1)

The fonts are not covered by the MIT License in `LICENSE`; each keeps its own OFL licence, whose text sits next to it in `skills/tangem-video-explainer/fonts/`.


- Inter, by The Inter Project Authors (from the original skill). `fonts/Inter-OFL.txt`
- Archivo, by The Archivo Project Authors (Omnibus-Type). `fonts/Archivo-OFL.txt`
- Golos Text, by The Golos Text Project Authors (Paratype). `fonts/GolosText-OFL.txt`

Archivo and Golos Text were taken unchanged from the Google Fonts repository (`ofl/archivo`, `ofl/golostext`).

Graphik LC (Commercial Type) is Tangem's licensed brand face. It is **not** included; the presets use it only when it is already installed on the machine.

## What the Tangem edition adds or changes

Added:

- `styles/tangem.json`, `styles/tangem-light.json`: the Tangem presets.
- `assets/tangem-kit.css`, `assets/tangem-kit.js`: Tangem motion helpers on top of `ExplainerStage`.
- `tangem/STYLE.md`: the style rules; `tangem/example/`: a neutral 12-second example project.
- `components/`: the shared element library slot, with one sample element.
- `docs/`: the team guide (GitBook-ready).

Changed (small, backward compatible; every older style and script works as before):

- `scripts/common.py`: `tangem` and `tangem-light` added to the preset list; a style font may be a list of candidates or globs (first file found wins).
- `scripts/build.py`:
  - injects the Tangem kit into graphics that mention `TangemKit`
  - copies `components/` (skill, then project) into each render
  - new caption keys `max_width`, `balance`, `border_width`, `split_on_punct`
  - `theme.glow: false` hides the background glow
  - `sfx_only_lufs` lifts an effects-only mix to a set loudness
- `SKILL.md`: renamed to `tangem-video-explainer`, section 0 with the Tangem defaults added; the rest is the original text.
- `reference.md`: the new presets and keys documented.
- `agents/openai.yaml`: names updated.
