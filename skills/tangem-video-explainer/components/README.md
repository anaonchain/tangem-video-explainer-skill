# Components: the shared element library

Ready-made animated elements that every explainer can reuse, so Claude assembles videos from approved pieces instead of drawing everything from scratch.

## How it works

- Each element is one folder here: `components/<name>/` with its file(s) and a `meta.json`.
- `build.py` copies this folder into every render, so a graphic reaches an element at `../assets/components/<name>/<file>`.
- A project can add its own elements in `<project>/components/<name>/`; they are copied on top and win on a name clash.

## What an element can be

| Kind | File | How a graphic uses it | Status |
|---|---|---|---|
| `svg` | static or line-art `.svg` | `<img>` for a still; inline the `<path>`s when it should draw itself with `k.draw` | works (see `check-badge`) |
| `png` | transparent `.png`, max 1920 px | `<img>`, moved with `k.rise`, `k.pop`, `k.push` | works |
| `video` | transparent `.webm` (VP9 with alpha) or `.mov` (ProRes 4444) | an animation exported from After Effects | not tested yet: try one with a draft render before relying on it |
| `lottie` | `.json` | needs a Lottie player that can seek frame by frame | not supported yet |

## meta.json

```json
{
  "name": "check-badge",
  "kind": "svg",
  "file": "check-badge.svg",
  "size": [112, 112],
  "grounds": ["dark"],
  "use": "When to use it, in one line, and which cue and sound go with it.",
  "example": "The HTML line and the TangemKit call that place and animate it.",
  "source": "Who made it and the licence."
}
```

Claude reads `use` and `example` to decide when and how to place the element, so write them as instructions.

## Adding an element

See "Add your own elements" in the repo docs. In short: export, keep it black, white, and grey, add `meta.json`, test it in a draft render, then open a pull request.
