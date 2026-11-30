# Add your own elements

Claude animates with code, so the more ready-made, approved pieces it has, the closer a draft gets to the real thing. The `components/` folder is where those pieces live. Every render copies it, so any graphic can use them.

## Where they go

- **For the whole team:** `skills/tangem-video-explainer/components/<name>/` in this repo (open a pull request).
- **For one project:** `<project>/components/<name>/` next to `script.md`. Project elements win on a name clash.

A graphic reaches an element at `../assets/components/<name>/<file>`.

## What an element can be

| Kind | Export as | Status |
|---|---|---|
| Icon, badge, line drawing | `.svg` (strokes 6 px, round caps, white on dark or black on light) | works |
| Still with transparency | `.png`, up to 1920 px | works |
| Animation from After Effects | transparent `.webm` (VP9 with alpha) or `.mov` (ProRes 4444) | not tested yet: render one draft with it before you rely on it |
| Lottie | `.json` | not supported yet |

## Step by step

1. **Make it on brand.** Black, white, and grey only; no gradients or glow. Check against [The Tangem style](tangem-preset.md).
2. **Create the folder** `components/<name>/` with a short lowercase name: `check-badge`, `tap-ring`, `card-flip`.
3. **Add the file** and a `meta.json`:

   ```json
   {
     "name": "check-badge",
     "kind": "svg",
     "file": "check-badge.svg",
     "size": [112, 112],
     "grounds": ["dark"],
     "use": "A confirmation: approved, signed, done. Pop it in on the word it confirms, with a chime.",
     "example": "<img id=\"ok\" src=\"../assets/components/check-badge/check-badge.svg\" style=\"position:absolute;left:448px;top:1260px;width:112px\">  then  k.pop(\"#ok\", k.at(\"s03\", 1.4));",
     "source": "Who made it, and the licence."
   }
   ```

   Claude reads `use` and `example` to decide when and how to place it, so write them as instructions.
4. **Test it.** Copy `tangem/example` to a scratch folder, put your element in one beat of `graphics/world.html`, and ask Claude to render a draft. Look at the frames.
5. **Share it.** Open a pull request with the folder. Only add files you have the right to share; never add customer data or unreleased product screens.

## Ask Claude to use them

```text
Use the elements in components/ where they fit before drawing anything new.
```

The skill already prefers them; saying it makes the choice explicit.
